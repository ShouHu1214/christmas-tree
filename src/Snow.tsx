import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { randomSeries, TAU } from './layout'

// A distant star field and falling snow in the same buffer, with a constant
// number of flakes and no position uploads between frames.
export function Snow({count}: {count:number}) {
  const uniforms=useMemo(()=>({time:{value:0}, dpr:{value:1}}),[])
  const {positions,seeds}=useMemo(()=>{
    const rand=randomSeries(807)
    const positions=new Float32Array(count*3)
    const seeds=new Float32Array(count)
    for(let i=0;i<count;i++){
      const angle=rand()*TAU
      const star=i%3!==0
      const r=star?105+rand()*38:Math.sqrt(rand())*37
      positions[3*i]=Math.cos(angle)*r
      positions[3*i+1]=(rand()-.5)*(star?128:54)
      positions[3*i+2]=Math.sin(angle)*r
      seeds[i]=(star?-1:1)*(.04+rand()*.96)
    }
    return {positions,seeds}
  },[count])
  useFrame(({clock,gl})=>{
    uniforms.time.value=clock.elapsedTime
    uniforms.dpr.value=gl.getPixelRatio()
  })
  return <points frustumCulled={false} renderOrder={4}>
    <bufferGeometry>
      <bufferAttribute attach="attributes-position" args={[positions,3]}/>
      <bufferAttribute attach="attributes-seed" args={[seeds,1]}/>
    </bufferGeometry>
    <shaderMaterial uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending}
      vertexShader={`
        uniform float time,dpr;
        attribute float seed;
        varying float strength;
        void main(){
          vec3 p=position;
          float s=abs(seed);
          float wave=sin(time*(.52+s)+p.x);
          if(seed>0.) {
            p.y=mod(p.y+27.-time*(.55+1.26*s),54.)-27.;
            p.x+=wave*.85;
          }
          vec4 mv=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*mv;
          float size=seed<0.?1.+2.*s:clamp((92.+215.*s*s)/-mv.z,1.,9.);
          gl_PointSize=size*dpr;
          strength=(seed<0.?.45:.61)*(.74+.26*wave)*smoothstep(3.,21.,-mv.z);
        }`}
      fragmentShader={`
        varying float strength;
        void main(){
          float r=length(gl_PointCoord-.5)*2.;
          float a=max(0.,1.-r);
          gl_FragColor=vec4(.99,.95,.81,strength*a*a);
        }`}/>
  </points>
}
