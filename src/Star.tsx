import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { height, TAU } from './layout'
import { useTreeTheme } from './TreeTheme'
import { StarShine } from './FairyLights'
import type { TreeState } from './settings'

// A raised centre and alternating bevels catch the light while the star turns.
function facets() {
  const vertices: number[] = []
  const colors: number[] = []
  function vertex(angle: number, radius: number, z: number, shade: number) {
    vertices.push(Math.sin(angle) * radius, Math.cos(angle) * radius, z)
    colors.push(shade)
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
  // Flat surface normals let each bevel catch a different reflection.
  const normals = new Float32Array(vertices.length)
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3()
  for (let i=0; i<vertices.length; i+=9) {
    a.fromArray(vertices,i)
    b.fromArray(vertices,i+3).sub(a)
    c.fromArray(vertices,i+6).sub(a)
    b.cross(c).normalize()
    if (b.z<0) b.negate()
    for (let j=i; j<i+9; j+=3) b.toArray(normals,j)
  }
  return { position: new Float32Array(vertices), color: new Float32Array(colors), normals }
}

export function TopStar({ state }: { state: TreeState }) {
  const theme = useTreeTheme()
  const group = useRef<THREE.Group>(null)
  const {position, color, normals}=useMemo(facets,[])
  const facing=useMemo(()=>new THREE.Quaternion(),[])
  useFrame(({clock,camera},dt)=>{
    if (!group.current) return
    const t=clock.elapsedTime
    const crystal=theme.tParticles.value[1]
    const sway=.36*Math.sin(.62*t)*theme.tMotion.value
    group.current.rotation.set(0,sway,0)
    if (crystal>0) {
      // Retain some parallax without ever turning the crystal edge-on.
      const lean=.33*camera.position.x/Math.max(1,camera.position.length())
      facing.copy(camera.quaternion)
      group.current.rotation.set(0,.72*sway-lean,0)
      facing.multiply(group.current.quaternion)
      group.current.rotation.set(0,sway,0)
      group.current.quaternion.slerp(facing,crystal)
    }
    group.current.position.y=height/2+1.65+.055*Math.sin(t*1.4)*theme.tMotion.value
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x,state==='FORMED'?1:0,5,Math.min(.1,dt)))
  })
  return <group ref={group} position={[0,height/2+1.65,0]}>
    <StarShine/>
    <mesh>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[position,3]}/>
        <bufferAttribute attach="attributes-normal" args={[normals,3]}/>
        <bufferAttribute attach="attributes-shade" args={[color,1]}/>
      </bufferGeometry>
      <shaderMaterial side={THREE.DoubleSide} uniforms={theme}
        vertexShader={`varying vec3 tint;
          attribute float shade;
          uniform vec3 tTop[3];
          uniform vec4 tParticles;
          uniform float tMotion,tPrism;
          void main(){
            tint=mix(tTop[0],tTop[1],shade);
            if(tParticles.y>0.) {
              vec3 n=normalize(normalMatrix*normal);
              float angle=dot(n,vec3(-.48,.42,.77));
              float reflectance=smoothstep(-.38,.8,angle);
              vec3 facet=mix(tTop[0],tTop[1],.19+.58*reflectance+.18*shade);
              float split=tPrism*smoothstep(.21,.79,abs(n.x));
              facet+=mix(vec3(-.15,.05,.19),vec3(.12,-.13,.22),.5+.5*n.x)*split;
              float glint=tMotion*smoothstep(.91,.99,angle);
              facet=mix(facet,tTop[1],max(glint,step(.95,shade)));
              tint=mix(tint,facet,tParticles.y);
            }
            gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          }`}
        fragmentShader={`varying vec3 tint; void main(){gl_FragColor=vec4(tint,1.);}`}/>
    </mesh>
  </group>
}
