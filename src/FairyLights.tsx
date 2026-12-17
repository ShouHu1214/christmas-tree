import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Quality, TreeState } from './settings'

// A spiral, bulbs and the pool of light below the tree share one draw call.
export function FairyLights({ state, quality }: { state: TreeState; quality: Quality }) {
  const uniforms = useMemo(() => ({
    t: { value: 0 }, zoom: { value: 1 }, formed: { value: 0 }
  }), [])
  const { start, target, color, power } = useMemo(() => {
    const bulbs = quality.lights
    const ribbon = 1050
    const count = bulbs + ribbon + 1050
    const start = new Float32Array(count * 3)
    const target = new Float32Array(count * 3)
    const color = new Float32Array(count * 3)
    const power = new Float32Array(count)
    const palette = ['#ff613c','#ffcf63','#ffebb0','#89ffcd','#ff3444','#ffc169','#ffedc4']
    for (let i=0; i<count; i++) {
      const lamp = i < bulbs
      const snow = i >= bulbs + ribbon
      const h = lamp ? Math.sqrt(Math.random()) : (i-bulbs)/ribbon
      const angle = lamp || snow ? Math.random()*Math.PI*2 : h*29 + .4
      const r = snow ? 4 + Math.random()**1.3 * 11 : h*9 + (lamp ? .28 : .64 + Math.random()*.22)
      const y = snow ? -11.72 + Math.sin(angle*3)*.08 + Math.random()*.3 : 10.9-h*21.6 + (lamp ? 0 : Math.random()*.14)
      target.set([Math.sin(angle)*r, y, Math.cos(angle)*r], i*3)
      start.set([(Math.random()-.5)*60,(Math.random()-.5)*54,(Math.random()-.5)*55], i*3)
      const c = new THREE.Color(lamp ? palette[i%palette.length] : i%4 ? '#ffbc55' : '#ffe8a6')
      color.set([c.r,c.g,c.b],i*3)
      power[i] = snow ? .12 + Math.random()**6 * .75 : lamp ? 1.15 + Math.random()*1.2 : i%13 ? .33 + Math.random()*.25 : 1.28
    }
    return {start,target,color,power}
  }, [quality])
  useFrame(({clock,size,gl},delta) => {
    uniforms.t.value = clock.elapsedTime
    uniforms.zoom.value = size.height * gl.getPixelRatio() * 1.15
    uniforms.formed.value = THREE.MathUtils.damp(uniforms.formed.value,state === 'FORMED' ? 1 : 0,3,delta)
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
        uniform float formed,zoom,t;
        attribute vec3 dest,tint; attribute float power;
        varying vec3 col; varying float pulse;
        void main(){
          pulse = .76 + .24 * sin(2.*t+position.x*6.);
          vec3 p=mix(position,dest,formed);
          vec4 mv=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*mv;
          gl_PointSize=clamp(power * zoom / -mv.z, 2., 120.);
          col=tint * (power<.7 ? .72 : 1.1);
        }`}
      fragmentShader={`
        varying vec3 col; varying float pulse;
        void main() {
          float r=2.*length(gl_PointCoord-.5);
          if(r>1.) discard;
          float core=1.-smoothstep(.04,.16,r);
          float glow=pow(1.-r,3.);
          gl_FragColor=vec4((col * (glow*.74 + core*1.7) + core*.44)*pulse,1.);
          #include <colorspace_fragment>
          gl_FragColor.a = min(1.,glow*2.6);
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
        gl_FragColor=vec4(1.,.75,.32, (.63+ray*.55)*pow(s,2.6));
      }`}/>
  </mesh>
}
