import { samplePattern, ShapeContext } from './shape'
import { useContext, useEffect, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { photoStart } from './figures'
import { decode, defaults } from './album'
import type { SceneProps } from './settings'

// Each atlas has a bounded memory footprint. Update the GPU only once after decoding.
export function PhotoOrnaments({ photos, quality, sceneState, notify, dense }: SceneProps) {
  const { shapeAmount, pattern, progress, figureMix, turn } = useContext(ShapeContext)
  const [atlas, setAtlas] = useState<{texture: THREE.CanvasTexture; side: number; total: number}>()
  const count = dense ? quality.ornaments : Math.min(quality.ornaments, Math.max(photos.length || defaults.length, quality.bloom ? 24 : 16))
  const [page, setPage] = useState(0)
  useEffect(() => {
    if (photos.length <= count) return
    const timer = setInterval(() => {
      if (!document.hidden) setPage(n => n + 1)
    }, 14000)
    return () => clearInterval(timer)
  }, [photos, count])
  const sources = useMemo(() => {
    if (!photos.length) return defaults.slice(0, count)
    const offset = (page % Math.ceil(photos.length / count)) * count
    return Array.from({length: Math.min(count, photos.length)}, (_, i) =>
      photos[photos.length - 1 - (offset + i) % photos.length].blob)
  }, [photos, count, page])
  const side = Math.ceil(Math.sqrt(sources.length))
  useEffect(() => {
    let cancelled = false
    async function build() {
      if (!side) return
      const tile = Math.min(384, Math.floor(quality.atlas / side))
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = tile * side
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      for (const [i, src] of sources.entries()) {
        const x = i % side * tile, y = Math.floor(i / side) * tile
        ctx.fillStyle = '#fff2d9'
        ctx.fillRect(x, y, tile, tile)
        try {
          const img = await decode(src)
          if (cancelled) return
          const dim = Math.min(img.naturalWidth, img.naturalHeight)
          ctx.drawImage(img, (img.naturalWidth - dim)/2, (img.naturalHeight - dim)/2, dim, dim,
            x + tile * .064, y + tile * .052, tile * .872, tile * .76)
        } catch {
          if (cancelled) return
          ctx.fillStyle = '#a77323'
          ctx.font = tile / 2 + 'px serif'
          ctx.fillText('✦', x + tile * .26, y + tile * .65)
          notify('部分照片加载失败，暂用星星代替')
        }
      }
      const next = new THREE.CanvasTexture(canvas)
      next.colorSpace = THREE.SRGBColorSpace
      next.flipY = false
      setAtlas({texture: next, side, total: sources.length})
    }
    const timer = setTimeout(build, 110)
    return () => { cancelled = true; clearTimeout(timer) }
  }, [sources, quality.atlas, side, notify])
  useEffect(() => () => atlas?.texture.dispose(), [atlas])
  const motion = useMemo(() => ({ time: {value:0}, formed:{value:1} }), [])
  useFrame(({clock}, delta) => {
    motion.time.value = clock.elapsedTime
    motion.formed.value = THREE.MathUtils.damp(
      motion.formed.value, sceneState === 'CHAOS' ? 0 : 1, 2.65, Math.min(delta, .1))
  })
  const scale = dense ? 1.1 : (photos.length ? 1.75 : 1.03) * Math.min(1, Math.sqrt(32 / count))
  if (!atlas || !side) return null
  return <instancedMesh args={[undefined, undefined, count]} frustumCulled={false}>
    <planeGeometry args={[1,1.16]}/>
    <shaderMaterial key={atlas.texture.uuid} side={THREE.DoubleSide} uniforms={{ ...motion, shapeAmount, pattern, progress, figureMix, turn, imported:{value:photos.length ? atlas.total : 0}, scale: {value:scale}, count:{value:count}, sheet: {value:atlas.texture}, cols:{value:atlas.side}, total:{value:atlas.total} }}
      vertexShader={`
        varying vec2 coord; varying float tile, light;
        uniform float time, formed, scale, count, shapeAmount, imported,total;
        ${samplePattern}
        mat2 rotation(float a) { float c=cos(a),s=sin(a); return mat2(c,s,-s,c); }
        float random(float i) { return fract(sin(i*45.764)*43758.5453); }
        void main(){
          float i=float(gl_InstanceID);
          tile=i; coord=uv;
          float h=(i+.3)/count;
          float y=7.-h*17.5;
          float r=(11.-y)*.409+.65;
          float a=i*2.4+.18;
          vec3 base=vec3(sin(a)*r,y,cos(a)*r);
          vec3 scatter=vec3(random(i+1.),random(i+32.),random(i+61.));
          scatter=(scatter-.5)*vec3(32.,26.,30.);
          vec3 p=position*mix(2.35,scale,formed);
          p.xy=rotation(sin(i*19.)*.24+.045*sin(time+i))*p.xy;
          p.yz=rotation(-.095)*p.yz;
          float yaw=sin(i+time*.45);
          float diff=atan(sin(a),cos(a))-yaw;
          p.zx=rotation(yaw+formed*diff)*p.zx;
          vec4 mv=modelViewMatrix*vec4(p+mix(scatter,base,formed),1.);
          if(shapeAmount>0.) {
            // A custom text pattern retains its photo row. For the three
            // presets, the very same hanging cards settle inside the outline.
            float n=min(imported,5.);
            float slot=i-(n-1.)*.5;
            float visible=step(i+.5,imported);
            if(imported>5.) {
              slot=mod(i+time*.3+2.5,imported)-2.5;
              visible*=1.-smoothstep(2.05,2.5,abs(slot));
            }
            vec3 center=(modelViewMatrix*vec4(0.,1.,0.,1.)).xyz;
            vec2 offset=rotation(.12*sin(i*7.4+time*.5))*position.xy;
            slot=clamp(slot,-2.5,2.5);
            vec3 card=center+vec3(slot*3.65,-11.45+.17*slot*slot+.085*sin(time+i),0.);
            card.xy+=offset*2.72*visible;
            vec3 pin=patternPoint(readPattern(${photoStart}+gl_InstanceID,0).xyz,time);
            float size=clamp(6.6/sqrt(count),.34,1.57);
            float featured=1.-step(total,i+.5);
            size*=mix(.39,1.,featured);
            pin.z+=.24+.24*featured;
            pin.xy+=rotation(.17*sin(i*7.4+.5)+.042*sin(time+i))*position.xy*size;
            pin.y+=.043*sin(time*.85+i);
            mv.xyz=mix(mv.xyz,mix(card,pin,figureMix),shapeAmount);
          }
          light=depthLight(mv.xyz);
          gl_Position=projectionMatrix*mv;
        }`}
      fragmentShader={`
        uniform sampler2D sheet; uniform float cols, total;
        varying vec2 coord; varying float tile, light;
        void main() {
          float index = mod(floor(tile + .5),total);
          vec2 local = vec2(gl_FrontFacing ? coord.x : 1.-coord.x, 1.-coord.y);
          vec2 cell = vec2(mod(index,cols),floor(index/cols));
          gl_FragColor = texture2D(sheet, (cell + .01 + local * .98) / cols);
          gl_FragColor.rgb*=light*light;
          #include <colorspace_fragment>
        }`}/>
  </instancedMesh>
}
