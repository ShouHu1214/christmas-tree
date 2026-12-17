import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { height, TAU } from './layout'
import { StarShine } from './FairyLights'
import type { TreeState } from './settings'

// A raised centre and alternating bevels catch the light while the star turns.
function facets() {
  const vertices: number[] = []
  const colors: number[] = []
  function vertex(angle: number, radius: number, z: number, shade: number) {
    vertices.push(Math.sin(angle) * radius, Math.cos(angle) * radius, z)
    colors.push(1, .55 + .43*shade, .1 + .62*shade)
  }
  for (const side of [1, -1]) {
    for (let i=0; i<10; i++) {
      const a=i*TAU/10, b=(i+1)*TAU/10
      const r=i%2 ? .65 : 1.4
      const s=i%2 ? 1.4 : .65
      const lit=i%2 ? .13 : .72
      vertex(0,0,.58*side,1)
      vertex(a,r,0,lit)
      vertex(b,s,0,lit+.09)
    }
  }
  return { position: new Float32Array(vertices), color: new Float32Array(colors) }
}

export function TopStar({ state }: { state: TreeState }) {
  const group = useRef<THREE.Group>(null)
  const {position, color}=useMemo(facets,[])
  useFrame(({clock},dt)=>{
    if (!group.current) return
    const t=clock.elapsedTime
    group.current.rotation.y=.36*Math.sin(.62*t)
    group.current.position.y=height/2+1.65+.055*Math.sin(t*1.4)
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x,state==='FORMED'?1:0,5,Math.min(.1,dt)))
  })
  return <group ref={group} position={[0,height/2+1.65,0]}>
    <StarShine/>
    <mesh>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[position,3]}/>
        <bufferAttribute attach="attributes-color" args={[color,3]}/>
      </bufferGeometry>
      <shaderMaterial side={THREE.DoubleSide} vertexColors
        vertexShader={`varying vec3 tint;
          void main(){
            tint=color;
            gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          }`}
        fragmentShader={`varying vec3 tint; void main(){gl_FragColor=vec4(tint,1.);}`}/>
    </mesh>
  </group>
}
