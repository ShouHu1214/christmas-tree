import { samplePattern, ShapeContext } from './shape'
import { useContext, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { randomSeries, TAU, height, radius } from './layout'
import type { Quality, TreeState } from './settings'

const palette = [0xe52a34,0xffb83f,0xbb102d,0xffda86,0xcf1525]
function decorationData(count: number) {
  const rand = randomSeries(321)
  const start = new Float32Array(count * 3), target = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3), info = new Float32Array(count * 3)
  const dye = new THREE.Color()
  for(let i=0; i<count; i++){
    const h=.085+.9*Math.pow(rand(),.7), a=rand()*TAU, r=radius*h+.045
    const j=3*i
    target[j]=Math.sin(a)*r
    target[j+1]=height*(.5-h)
    target[j+2]=Math.cos(a)*r
    start[j]=rand()*48-24
    start[j+1]=rand()*40-20
    start[j+2]=rand()*46-23
    dye.setHex(palette[i%palette.length], THREE.LinearSRGBColorSpace).toArray(colors,j)
    info[j]=(.35+.47*rand()) * (.8+.2*h)
    info[j+1]=i%12===7 ? 2 : i%6===4 ? 1 : 0
    info[j+2]=rand()*TAU
  }
  return {start,target,colors,info}
}

// One vertex per bauble, parcel or striped sweet. Shade the curved surface in
// view space to keep specular highlights smooth at any zoom.
export function Decorations({state,quality}:{state: TreeState; quality: Quality}) {
  const { shapeAmount, pattern, progress, figureMix, turn } = useContext(ShapeContext)
  const {start,target,colors,info} = useMemo(()=>decorationData(quality.elements),[quality.elements])
  const uniforms=useMemo(()=>({ shapeAmount, pattern, progress, figureMix, turn, formed:{value:0}, zoom:{value:1}, time:{value:0} }),[shapeAmount,pattern,progress,figureMix,turn])
  useFrame(({clock,gl,size},dt)=>{
    uniforms.formed.value=THREE.MathUtils.damp(uniforms.formed.value,state==='CHAOS'?0:1,3.1,Math.min(.1,dt))
    uniforms.zoom.value=size.height*gl.getPixelRatio()*1.207
    uniforms.time.value=clock.elapsedTime
  })
  return <points frustumCulled={false}>
    <bufferGeometry>
      <bufferAttribute attach="attributes-position" args={[start,3]}/>
      <bufferAttribute attach="attributes-goal" args={[target,3]}/>
      <bufferAttribute attach="attributes-dye" args={[colors,3]}/>
      <bufferAttribute attach="attributes-details" args={[info,3]}/>
    </bufferGeometry>
    <shaderMaterial uniforms={uniforms} vertexShader={`
      uniform float formed,zoom,time,shapeAmount;
      ${samplePattern}
      attribute vec3 goal,dye,details;
      varying vec3 tint,shape;
      void main(){
        float f=smoothstep(0.,1.,formed);
        vec4 mv=modelViewMatrix*vec4(mix(position,goal,f),1.);
        if (shapeAmount>0.) {
          vec3 target=patternPoint(readPattern(gl_VertexID*97+11,0).xyz,time);
          target.z+=.35;
          mv.xyz=mix(mv.xyz,target,shapeAmount);
        }
        gl_Position=projectionMatrix*mv;
        float giftScale = details.y == 1.0 ? 1.25 : 1.0;
        gl_PointSize=clamp(details.x*giftScale*zoom/-mv.z,2.,160.)*mix(1.,.73*figureMix,shapeAmount);
        if(shapeAmount*(1.-figureMix)>=.99) gl_Position=vec4(2.,2.,2.,1.);
        tint=dye*depthLight(mv.xyz);
        float angle=details.z+sin(time*(.28+details.x)+details.z)*mix(1.85,.12,f);
        shape=vec3(cos(angle),sin(angle),details.y);
      }`} fragmentShader={`
      varying vec3 tint,shape;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=dot(p,p);
        vec3 color;
        if(shape.z<.5){
          if(r>1.) discard;
          vec3 n=vec3(p,sqrt(1.-r));
          float light=max(0.,dot(n,vec3(-.38,-.63,.68)));
          float spec=max(0.,dot(n,vec3(-.33,-.49,.806)));
          float rim=r*r*r;
          color=tint*(.41+.65*light)+vec3(1.,.89,.64)*(.19*rim+.95*pow(spec,58.)+.24*pow(spec,8.));
          color+=vec3(.26,.115,.03)*smoothstep(.52,.91,p.y);
        } else {
          vec2 uv=mat2(shape.x,-shape.y,shape.y,shape.x)*p;
          if(shape.z<1.5) {
            if(max(abs(uv.x),abs(uv.y))>.69) discard;
            color=mix(tint,vec3(1.,.87,.53),step(min(abs(uv.x),abs(uv.y)),.105));
            color*=.98-.25*uv.y;
          } else {
            if(abs(uv.x)>.245||abs(uv.y)>.95) discard;
            color=mix(vec3(.93,.08,.12),vec3(1.,.96,.81),step(.5,fract(uv.y*2.+uv.x)));
            color*=1.-uv.x*uv.x*7.;
          }
        }
        gl_FragColor=vec4(color,1.);
      }`}/>
  </points>
}
