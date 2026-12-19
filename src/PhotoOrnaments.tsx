import { useTreeTheme } from './TreeTheme'
import { samplePattern, ShapeContext } from './shape'
import { useContext, useEffect, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { photoStart } from './figures'
import { decode } from './album'
import { starCanvas, starCount } from './starLights'
import type { Photo, SceneProps } from './settings'

interface AlbumPage {
  photos: Photo[]
  texture: THREE.CanvasTexture
  side: number
  total: number
}

// Heights and azimuths for a handful of ornaments. Keep each spot
// independent of the album so adding one card replaces exactly one star.
const hangingSpots = [
  [.43,-.04], [.71,.88], [.235,-.92], [.055,.90], [.91,-.28],
  [.33,2.16], [.83,-2.14], [.58,2.96], [.56,-1.48],
  [.48,1.40], [.12,-2.52], [.89,1.98],
  [.35,1.10], [.68,-2.85], [.82,-1.03], [.19,2.95],
]

export function PhotoOrnaments({ photos, quality, sceneState, notify, dense }: SceneProps) {
  const { shapeAmount, pattern, progress, figureMix, turn } = useContext(ShapeContext)
  const [atlas, setAtlas] = useState<AlbumPage>()
  const capacity = quality.ornaments
  const [page, setPage] = useState(0)
  useEffect(() => {
    if (photos.length <= capacity) return
    const timer = setInterval(() => {
      if (!document.hidden) setPage(n => n + 1)
    }, 14000)
    return () => clearInterval(timer)
  }, [photos, capacity])
  useEffect(() => {
    let cancelled = false
    async function build() {
      if (!photos.length) { setAtlas(undefined); return }
      const end = photos.length - (page % Math.ceil(photos.length / capacity))*capacity
      const sources = photos.slice(Math.max(0, end-capacity), end).reverse()
      const side = Math.ceil(Math.sqrt(sources.length))
      const tile = Math.min(384, Math.floor(quality.atlas / side))
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = tile * side
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      let total = 0
      for (const { blob } of sources) {
        try {
          const img = await decode(blob)
          if (cancelled) return
          const x = total % side * tile, y = Math.floor(total / side) * tile
          const dim = Math.min(img.naturalWidth, img.naturalHeight)
          ctx.fillStyle = '#fff2d9'
          ctx.fillRect(x, y, tile, tile)
          ctx.drawImage(img, (img.naturalWidth - dim)/2, (img.naturalHeight - dim)/2, dim, dim,
            x + tile * .064, y + tile * .052, tile * .872, tile * .76)
          total++
        } catch {
          if (cancelled) return
          notify('部分照片加载失败，暂用星星代替')
        }
      }
      const texture = new THREE.CanvasTexture(canvas)
      texture.colorSpace = THREE.SRGBColorSpace
      texture.flipY = false
      setAtlas({ photos, texture, side, total })
    }
    const timer = setTimeout(build, 110)
    return () => { cancelled = true; clearTimeout(timer) }
  }, [photos, page, capacity, quality.atlas, notify])
  useEffect(() => () => atlas?.texture.dispose(), [atlas])
  const stars = useMemo(() => {
    const texture = new THREE.CanvasTexture(starCanvas())
    texture.colorSpace = THREE.SRGBColorSpace
    texture.flipY = false
    return texture
  }, [])
  useEffect(() => () => stars.dispose(), [stars])
  const theme = useTreeTheme()
  const motion = useMemo(() => ({ time: {value:0}, formed:{value:1} }), [])
  useFrame(({clock}, delta) => {
    motion.time.value = clock.elapsedTime
    motion.formed.value = THREE.MathUtils.damp(
      motion.formed.value, sceneState === 'CHAOS' ? 0 : 1, 2.65, Math.min(delta, .1))
  })

  // Cards are opaque. A second, transparent batch draws just the unoccupied
  // slots, so the halos never write rectangular holes into the depth buffer.
  // Reserve the incoming slots while the new atlas decodes. Appending
  // photos can keep the previous cards visible without reviving deleted ones.
  const ready = atlas?.photos === photos
  const appending = atlas && photos.length > atlas.photos.length &&
    atlas.photos.every((photo,i) => photo.id === photos[i].id)
  const cards = atlas && (ready || appending) ? Math.min(capacity, atlas.total) : 0
  const imported = ready ? cards : Math.min(capacity, photos.length)
  const count = Math.max(imported, dense ? hangingSpots.length : 12)
  const layoutKey = [imported, count, dense].join('-')
  const uniforms = {
    ...theme, ...motion, shapeAmount, pattern, progress, figureMix, turn,
    imported: {value:imported}, count: {value:count},
    scale: {value:dense ? 1.1 : 1.75*Math.min(1, Math.sqrt(32/count))},
  }
  return <>
    {atlas && cards > 0 && <instancedMesh key={atlas.texture.uuid + layoutKey} args={[undefined, undefined, cards]} frustumCulled={false}>
      <planeGeometry args={[1,1.16]}/>
      <shaderMaterial side={THREE.DoubleSide} uniforms={{...uniforms, starLayer:{value:0}, sheet:{value:atlas.texture}, cols:{value:atlas.side}}}
        vertexShader={ornamentVertex}
        fragmentShader={`
          uniform sampler2D sheet; uniform float cols;
          uniform vec3 tFrame;
          varying vec2 coord; varying float light; flat varying int tile;
          void main() {
            vec2 local = vec2(gl_FrontFacing ? coord.x : 1.-coord.x, 1.-coord.y);
            int side=int(cols);
            vec2 cell=vec2(tile%side,tile/side);
            vec2 uv=.01+local*.98;
            gl_FragColor = texture2D(sheet, (cell+uv)/cols);
            // Match the atlas inset. Only recolour the paper outside the image.
            if(uv.x<.064 || uv.x>.936 || uv.y<.052 || uv.y>.812)
              gl_FragColor.rgb=tFrame;
            gl_FragColor.rgb*=light*light;
            #include <colorspace_fragment>
          }`}/>
    </instancedMesh>}
    {count > imported && <instancedMesh key={layoutKey} args={[undefined, undefined, count-imported]} frustumCulled={false} renderOrder={1}>
      <planeGeometry/>
      <shaderMaterial transparent depthWrite={false} side={THREE.DoubleSide} forceSinglePass
        uniforms={{...uniforms, starLayer:{value:1}, starStrip:{value:stars}}}
        vertexShader={ornamentVertex}
        fragmentShader={`
          uniform sampler2D starStrip;
          uniform vec3 tStars[5];
          uniform vec4 tFinish,tParticles;
          varying vec2 coord; varying float light; flat varying int tile;
          void main() {
            int cell=tile%${starCount};
            vec2 uv=vec2((float(cell)+.005+.99*coord.x)/${starCount}.,1.-coord.y);
            gl_FragColor=texture2D(starStrip,uv);
            vec3 base=gl_FragColor.rgb;
            float white=min(base.r,min(base.g,base.b));
            float level=max(base.r,max(base.g,base.b));
            vec3 dye=tStars[cell]*(level-white)+white;
            gl_FragColor.rgb=mix(base,dye,tFinish.w)*light;
            gl_FragColor.rgb=mix(gl_FragColor.rgb,min(gl_FragColor.rgb,vec3(1.,.9,.58)),tParticles.x);
            gl_FragColor.a*=min(1.,light)*(1.-.18*tParticles.x-.10*tParticles.y);
            #include <colorspace_fragment>
          }`}/>
    </instancedMesh>}
  </>
}

const ornamentVertex = `
  varying vec2 coord; varying float light; flat varying int tile;
  uniform float time, formed, scale, count, shapeAmount, imported, starLayer, tMotion;
  const vec2 spots[${hangingSpots.length}]=vec2[](
    ${hangingSpots.map(([h,a])=>'vec2('+h+','+a+')').join(',')}
  );
  ${samplePattern}
  mat2 rotation(float a) { float c=cos(a),s=sin(a); return mat2(c,s,-s,c); }
  float random(float i) { return fract(sin(i*45.764)*43758.5453); }
  void main(){
    // Instance IDs must be flat. Interpolation can turn 5 into 4.999999,
    // selecting another tint or crossing a row boundary in the photo atlas.
    tile=gl_InstanceID+int(starLayer*imported);
    float i=float(tile);
    coord=uv;
    vec2 spot=count<=${hangingSpots.length}. ? spots[int(i)] : vec2((i+.3)/count,i*2.4+.18);
    float y=7.-spot.x*17.5;
    float r=(11.-y)*.409+.65;
    float a=spot.y;
    vec3 base=vec3(sin(a)*r,y,cos(a)*r);
    vec3 scatter=vec3(random(i+1.),random(i+32.),random(i+61.));
    scatter=(scatter-.5)*vec3(32.,26.,30.);
    float phase=i*2.73;
    float sparkle=.5+.5*tMotion*sin(phase+time*(1.6+.8*random(i+5.)));
    vec4 mv=modelViewMatrix*vec4(mix(scatter,base,formed),1.);
    if(starLayer>.5) {
      float width=mix(3.4,1.54+.6*scale,formed)*(.79+.23*random(i+13.)+.13*sparkle);
      mv.xy+=rotation(.18*tMotion*sin(phase+time*.7))*position.xy*width;
    } else {
      vec3 p=position*mix(2.35,scale,formed);
      p.xy=rotation(sin(i*19.)*.24+.045*sin(time+i))*p.xy;
      p.yz=rotation(-.095)*p.yz;
      float yaw=sin(i+time*.45);
      float diff=atan(sin(a),cos(a))-yaw;
      p.zx=rotation(yaw+formed*diff)*p.zx;
      mv.xyz+=mat3(modelViewMatrix)*p;
    }
    if(shapeAmount>0.) {
      float n=min(imported,5.);
      float slot=i-(n-1.)*.5;
      float visible=1.-starLayer;
      if(imported>5.) {
        slot=mod(i+time*.3+2.5,imported)-2.5;
        visible*=1.-smoothstep(2.05,2.5,abs(slot));
      }
      vec3 center=(modelViewMatrix*vec4(0.,1.,0.,1.)).xyz;
      vec2 offset=rotation(.12*sin(i*7.4+time*.5))*position.xy;
      slot=clamp(slot,-2.5,2.5);
      vec3 card=center+vec3(slot*3.65,-11.45+.17*slot*slot+.085*sin(time+i),0.);
      card.xy+=offset*2.72*visible;
      vec3 pin=patternPoint(readPattern(${photoStart}+int(i),0).xyz,time);
      float size=clamp(6.6/sqrt(count),.34,1.57)*mix(1.,1.16+.19*sparkle,starLayer);
      // A small forward bias clears the tips of the needles while stars
      // on the far side are still occluded by the body of the figure.
      pin.z+=.48+.42*starLayer;
      pin.xy+=rotation(.17*sin(i*7.4+.5)+.042*sin(time+i))*position.xy*size;
      pin.y+=.043*sin(time*.85+i);
      mv.xyz=mix(mv.xyz,mix(card,pin,figureMix),shapeAmount);
    }
    light=depthLight(mv.xyz)*mix(1.,.78+.48*sparkle,starLayer);
    gl_Position=projectionMatrix*mv;
  }`
