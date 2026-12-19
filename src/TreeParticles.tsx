import { useContext, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useTreeTheme } from './TreeTheme'
import { ShapeContext } from './shape'
import { randomSeries } from './layout'
import { levels, type Background, type Quality } from './settings'

type Props = {
  quality: Quality
  background: Background
  roots: Int16Array
  tips: Int16Array
  economy: boolean
  light: Uint8Array
  clockTime: THREE.IUniform<number>
  formed: THREE.IUniform<number>
}

// Sample endpoints of the outer sprays once, directly from the packed needle data.
function particles(quality: Quality, roots: Int16Array, tips: Int16Array, light: Uint8Array) {
  // Contiguous ranges for gold, diamond dust, petals and ice, in tParticles order.
  const sizes=quality===levels.low ? [140,48,12,10]
    : quality===levels.high ? [560,152,42,36] : [320,96,28,24]
  const offsets=[0]
  for (const size of sizes) offsets.push(offsets[offsets.length-1]+size)
  const count=offsets[4]
  const kind=new Uint8Array(count)
  sizes.forEach((_,i)=>kind.fill(i,offsets[i],offsets[i+1]))
  const random = randomSeries(1818)
  const seed = new Float32Array(count*3)
  const position = new Float32Array(count*3)
  const anchor = new Float32Array(count*3)
  for (let i=0; i<count; ++i) {
    for (let k=0; k<3; ++k) seed[3*i+k]=random()
    if (i%4 || kind[i]>1) continue
    let j=0
    for (let n=0;n<10;n++) {
      j=Math.floor(random()*(roots.length/9))*9
      if (Math.hypot(roots[j],roots[j+2])>.35*(11*2048-roots[j+1])) break
    }
    for (let k=0;k<3;k++) position[3*i+k]=roots[j+k]/2048+tips[j+k]/32767
    // Same phase, frequency and branch height as Foliage's swaying needle.
    anchor[3*i]=light[j+2]/255*6.283
    anchor[3*i+1]=.55+light[j+1]/255
    anchor[3*i+2]=roots[j+1]/2048
  }
  const attributes = {
    anchor: new THREE.BufferAttribute(anchor,3),
    kind: new THREE.BufferAttribute(kind,1),
    position: new THREE.BufferAttribute(position,3),
    seed: new THREE.BufferAttribute(seed,3),
  }
  return {attributes,offsets}
}

export function TreeParticles({ quality, background, economy, roots, tips, light, formed, clockTime }: Props) {
  const theme = useTreeTheme()
  const { shapeAmount } = useContext(ShapeContext)
  const points = useRef<THREE.Points>(null)
  const {attributes,offsets}=useMemo(
    ()=>particles(quality,roots,tips,light),[quality,roots,tips,light])
  const density=useRef(1)
  const uniforms=useMemo(()=>({
    ...theme, clockTime, time:{value:0}, zoom:{value:0}, fade:{value:0}, snow:{value:0},
  }),[theme,clockTime])
  useFrame(({size,gl},dt)=>{
    if (!points.current) return
    const fade=THREE.MathUtils.smoothstep(formed.value,0,1)*(1-shapeAmount.value)
    const weights=theme.tParticles.value
    let first=4, end=0
    for (let i=0;i<4;++i) {
      if (fade*weights[i]<=.001) continue
      first=Math.min(i,first)
      end=i+1
    }
    points.current.visible=end>0
    if (!end) return
    density.current=THREE.MathUtils.damp(density.current,economy ? .5 : 1,6,dt)
    // A contiguous subset avoids new GPU buffers on slow frames. Keep every
    // active range during a crossfade so a theme never vanishes mid-transition.
    const count=offsets[end]-offsets[first]
    const limit=end===first+1 ? Math.round(count*density.current) : count
    points.current.geometry.setDrawRange(offsets[first],limit)
    uniforms.snow.value=THREE.MathUtils.damp(uniforms.snow.value,background==='snow'?1:0,6,dt)
    uniforms.time.value+=Math.min(.1,dt)*theme.tMotion.value
    uniforms.zoom.value=size.height*gl.getPixelRatio()*1.2
    uniforms.fade.value=fade*theme.tDim.value
  })
  return <points ref={points} frustumCulled={false} renderOrder={1.5}>
    <bufferGeometry key={quality.foliage} attributes={attributes}/>
    <shaderMaterial uniforms={uniforms} transparent depthWrite={false}
      vertexShader={`
        attribute vec3 seed,anchor;
        attribute float kind;
        uniform float time,clockTime,zoom,fade,tMotion,tPrism,snow;
        uniform vec4 tParticles;
        varying vec3 light;
        varying vec4 spin;
        void main(){
          float phase=6.283185*seed.x;
          float wave=sin(time*(1.1+seed.z)+phase*5.);
          float weight=tParticles[int(kind)];
          bool tip=kind<1.5 && gl_VertexID%4==0;
          vec3 p;
          float width,intensity;
          spin=vec4(1.,0.,1.,kind);
          if(kind<1.5) {
            float h=fract(seed.y-time*(.018+.018*seed.z));
            float a=phase+.13*sin(.52*time+phase);
            float r=h*9.+.4+3.9*seed.z+.27*wave;
            p=tip?position:vec3(sin(a)*r,11.-22.6*h,cos(a)*r);
            intensity=tip ? tMotion*smoothstep(.48+.21*kind,.995,wave)
                          : (.66+.3*tMotion*wave)*smoothstep(0.,.1,min(h,1.-h));
            width=tip?.48+.32*seed.z:.13+.3*seed.z;
            if(tip) {
              float sway=.022*sin(clockTime*anchor.y+anchor.x);
              p.xy+=vec2(.04*sin(clockTime*.6+anchor.z+sway),sway);
              if(kind>.5) {
                vec3 n=normalize(mat3(modelViewMatrix)*vec3(p.x,.45,p.z));
                float view=dot(n,vec3(-.52,.08,.85));
                float flash=sin(phase*5.+time*1.33+2.4*view);
                intensity=tMotion*smoothstep(.5,.99,flash)*smoothstep(-.21,.42,n.z);
                width+=.66+.33*tPrism;
              }
            }
          } else {
            bool ice=kind>2.5;
            float h=fract(seed.y+time*(.026+.026*seed.z)*(ice?.64:1.));
            float a=phase+.22*sin(.68*time+2.*phase);
            float r=h*7.4+2.15+4.1*seed.z;
            p=vec3(sin(a)*r+.5*wave,11.5-23.3*h,cos(a)*r);
            float angle=phase+(ice?.31*time:.79*wave+time*.43);
            spin.xy=vec2(cos(angle),sin(angle));
            spin.z=.36+.64*abs(cos(phase+.87*time));
            width=(.51+.48*seed.z)*(ice?1.02:.89);
            intensity=smoothstep(.0,.16,min(h,1.-h))*(.66+.34*tMotion);
            if(ice) {
              // Thin out every second crystal against the existing snow layer.
              intensity*=(.74+.21*tMotion*wave)*(gl_VertexID%2==0?1.-snow:1.);
            } else intensity*=.78;
          }
          vec4 mv=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*mv;
          float alpha=fade*weight*intensity;
          if(alpha<.004) gl_Position=vec4(2.,2.,2.,1.);
          gl_PointSize=clamp(width*zoom/-mv.z,2.,38.);
          light=vec3(seed.y,tip?1.:0.,alpha);
        }`}
      fragmentShader={`
        varying vec3 light;
        varying vec4 spin;
        uniform float tPrism;
        void main(){
          vec2 uv=gl_PointCoord*2.-1.;
          if(spin.w>1.5) {
            vec2 q=mat2(spin.x,spin.y,-spin.y,spin.x)*uv;
            if(spin.w<2.5) {
              // One petal with a notched lip, a soft fold and a tapered base.
              q.x/=spin.z;
              q.x+=.09*q.y*q.y;
              float notch=.28*(1.-smoothstep(0.,.26,abs(q.x)));
              float d=length(vec2(q.x*(1.52+.39*q.y),q.y+notch));
              float alpha=1.-smoothstep(.72,.94,d);
              vec3 color=mix(vec3(1.,.54,.72),vec3(1.,.91,.95),.48-.48*q.y);
              color*=.88+.12*smoothstep(-.17,.19,q.x);
              gl_FragColor=vec4(color,alpha*light.z);
            } else {
              // Fold the point into a 30-degree wedge and draw a stem with two barbs.
              q=abs(q);
              if(q.y>.57735*q.x) q=vec2(dot(q,vec2(.5,.866)),abs(dot(q,vec2(.866,-.5))));
              float branch=min(abs(q.x-q.y-.3),abs(q.x-q.y-.57))+.9*max(0.,q.y-.17);
              float d=min(q.y,branch);
              float alpha=(1.-smoothstep(.018,.126,d))*(1.-smoothstep(.72,.99,length(q)));
              gl_FragColor=vec4(mix(vec3(.95,1.,1.),vec3(.52,.84,1.),q.x),alpha*light.z);
            }
            return;
          }
          vec2 p=abs(uv);
          float r=length(p);
          if(r>=1.) discard;
          float core=1.-smoothstep(.08,.44-.26*light.y,r);
          float ray=light.y*(1.-smoothstep(.0,.1,min(p.x,p.y)))*(1.-r);
          float halo=(1.-r)*(1.-r);
          vec3 dust=mix(vec3(1.,.56,.055),vec3(1.,.87,.31),light.x);
          vec3 c=mix(dust,vec3(1.,.953,.78),.72*core+.25*ray);
          if(spin.w>.5) {
            vec3 prism=mix(vec3(.6,.87,1.),vec3(.94,.81,1.),light.x);
            c=mix(vec3(.89,.95,1.),prism,tPrism);
            c=mix(c,vec3(1.),core);
            if(light.y>.5) {
              ray=(1.-smoothstep(.005,.075,min(p.x,p.y)))*(1.-r);
              c=mix(c,vec3(1.),ray);
            }
          }
          gl_FragColor=vec4(c,light.z*min(1.,.46*halo+.83*core+.88*ray));
        }`}/>
  </points>
}
