import { samplePattern, ShapeContext } from './shape'
import { useContext, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { randomSeries } from './layout'
import * as THREE from 'three'
import type { Quality, TreeState } from './settings'

// A spiral, bulbs and the pool of light below the tree share one draw call.
export function FairyLights({ state, quality }: { state: TreeState; quality: Quality }) {
  const { shapeAmount, pattern, progress } = useContext(ShapeContext)
  const uniforms = useMemo(() => ({
    shapeAmount, pattern, progress, t: { value: 0 }, zoom: { value: 1 }, formed: { value: 0 }, shine: {value:0}
  }), [shapeAmount, pattern, progress])
  const { start, target, color, power } = useMemo(() => {
    const rand = randomSeries(2497)
    const bulbs = quality.lights
    const ribbon = quality.bloom ? 1100 : 820
    const count = bulbs + ribbon + 1050
    const start = new Float32Array(count * 3)
    const target = new Float32Array(count * 3)
    const color = new Float32Array(count * 3)
    const power = new Float32Array(count)
    const palette = ['#ff613c','#ffcf63','#ffebb0','#89ffcd','#ff3444','#ffc169','#ffedc4']
    for (let i=0; i<count; i++) {
      const lamp = i < bulbs
      const snow = i >= bulbs + ribbon
      const h = lamp ? Math.pow(rand(),.62) : Math.sqrt((i-bulbs)/ribbon)
      const angle = lamp || snow ? rand()*Math.PI*2 : h*29 + .85
      const r = snow ? 4 + rand()**1.3 * 11 : h*9 + (lamp ? .39 : .58 + rand()*.12)
      const y = snow ? -11.72 + Math.sin(angle*3)*.08 + rand()*.3 : 11.05-h*21.6 + (lamp ? 0 : rand()*.14)
      target.set([Math.sin(angle)*r, y, Math.cos(angle)*r], i*3)
      start.set([(rand()-.5)*60,(rand()-.5)*54,(rand()-.5)*55], i*3)
      const c = new THREE.Color(lamp ? palette[i%palette.length] : i%4 ? '#ffbc55' : '#ffe8a6')
      color.set([c.r,c.g,c.b],i*3)
      power[i] = snow ? .12 + rand()**6 * .75 : lamp ? .9 + rand()*1.02 : i%16 ? .39 + rand()*.19 : 1.08
    }
    return {start,target,color,power}
  }, [quality])
  useFrame(({clock,size,gl},delta) => {
    uniforms.t.value = clock.elapsedTime
    uniforms.shine.value = quality.bloom ? 1 : 0
    uniforms.zoom.value = size.height * gl.getPixelRatio() * 1.15
    uniforms.formed.value = THREE.MathUtils.damp(uniforms.formed.value,state === 'FORMED' ? 1 : 0,3.1,Math.min(.1,delta))
  })
  return <points renderOrder={2} frustumCulled={false}>
    <bufferGeometry>
      <bufferAttribute attach="attributes-position" args={[start,3]} />
      <bufferAttribute attach="attributes-dest" args={[target,3]} />
      <bufferAttribute attach="attributes-tint" args={[color,3]} />
      <bufferAttribute attach="attributes-power" args={[power,1]} />
    </bufferGeometry>
    <shaderMaterial uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending}
      vertexShader={`
        uniform float formed,zoom,t,shine,shapeAmount;
        ${samplePattern}
        attribute vec3 dest,tint; attribute float power;
        varying vec3 col; varying float pulse, flare;
        void main(){
          pulse = .82 + .18 * sin(t*(1.4+.033*position.z)+position.x*6.);
          pulse*=1.-.85*shapeAmount;
          flare=shine*step(1.28,power)*smoothstep(.82,1.,pulse);
          vec3 p=mix(position,dest,smoothstep(0.,1.,formed));
          vec4 mv=modelViewMatrix*vec4(p,1.);
          col=sqrt(tint)*(power<.7 ? .82 : 1.);
          float diameter=power*(1.-shapeAmount*.72);
          if (shapeAmount>0. && gl_VertexID < 180) {
            vec4 point=readPattern(gl_VertexID,0);
            vec3 glow=patternPoint(point.xyz,t);
            glow.z+=.19;
            mv.xyz=mix(mv.xyz,glow,shapeAmount);
            float spark=pow(.5+.5*sin(1.9*t+position.y),5.)*point.w;
            flare=mix(flare,spark,shapeAmount);
            pulse=mix(pulse,.18+.74*spark,shapeAmount);
            diameter=mix(diameter,.72+1.98*spark,shapeAmount);
            col=mix(col,vec3(1.,.79,.51),shapeAmount);
          }
          gl_Position=projectionMatrix*mv;
          gl_PointSize=clamp(diameter*zoom/-mv.z,1.,98.);
        }`}
      fragmentShader={`
        varying vec3 col; varying float pulse, flare;
        void main() {
          vec2 p=2.*gl_PointCoord-1.;
          float r=length(p);
          if(r>1.) discard;
          float core=1.-smoothstep(.055,.16,r);
          float halo=1.-r;
          halo=halo*halo*halo;
          float ray=flare*max(0.,1.-min(abs(p.x),abs(p.y))*26.)*(1.-r);
          vec3 glow=col*(.76+.45*core)+.55*core;
          gl_FragColor=vec4(glow,pulse*min(1., .87*halo+.75*core+.56*ray));
        }`}/>
  </points>
}

export function StarShine() {
  return <mesh renderOrder={3}><planeGeometry/>
    <shaderMaterial transparent depthWrite={false} blending={THREE.AdditiveBlending}
      vertexShader={`varying vec2 coord; void main(){
        coord=uv-.5;
        vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);
        mv.xy+=position.xy*9.*length(modelMatrix[0].xyz);
        gl_Position=projectionMatrix*mv;
      }`}
      fragmentShader={`varying vec2 coord; void main(){
        float s=max(0.,1.-length(coord)*2.);
        float ray=pow(max(0.,1.-abs(coord.x*coord.y)*42.),9.);
        gl_FragColor=vec4(1.,.75,.32, (.66+ray*.49)*pow(s,2.8));
      }`}/>
  </mesh>
}
