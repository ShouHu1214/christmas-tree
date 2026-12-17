import { ShapeContext } from './shape'
import { useContext, useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { height, radius } from './layout'
import type { TreeState } from './settings'

// Hand-place a few larger packages around the canopy, independent of quality.
const gifts = [
  { h: .28, angle: -.61, size: 1.12, color: 0xe72b41 },
  { h: .39, angle: 2.45, size: 1.23, color: 0x117d6e },
  { h: .51, angle: .85, size: 1.34, color: 0x157b68 },
  { h: .58, angle: -2.22, size: 1.3, color: 0xe72b41 },
  { h: .68, angle: -.52, size: 1.36, color: 0xc91a36 },
  { h: .79, angle: 3.03, size: 1.48, color: 0x177d6d },
  { h: .88, angle: .71, size: 1.48, color: 0xe72b41 },
].map(({ h, angle, size, color }, i) => {
  const r = h * radius + .92
  return {
    angle, size, color: new THREE.Color(color),
    tree: new THREE.Vector3(Math.sin(angle)*r, (.5-h)*height, Math.cos(angle)*r),
    scatter: new THREE.Vector3(Math.sin(angle)*12, (3-i)*4.3, Math.cos(angle)*10),
  }
})

function packageGeometry() {
  const parts: THREE.BufferGeometry[] = []
  function add(part: THREE.BufferGeometry, ribbon: number) {
    const flags = new Float32Array(part.attributes.position.count).fill(ribbon)
    part.setAttribute('ribbon', new THREE.BufferAttribute(flags,1))
    parts.push(part)
  }
  const box = (x:number, y:number, z:number, offset:number, gold=0) =>
    add(new THREE.BoxGeometry(x,y,z).translate(0,offset,0), gold)
  box(1,.76,1,-.09)
  box(1.07,.2,1.07,.37)
  for (const [width,depth] of [[.16,1.012],[1.012,.16]]) {
    box(width,.76,depth,-.09,1)
    box(width*1.07,.21,depth*1.07,.37,1)
  }
  for (const side of [-1,1]) {
    add(new THREE.TorusGeometry(.18,.043,6,18)
      .scale(1,.58,1).rotateZ(side*.51).translate(side*.17,.6,0),1)
  }
  box(.16,.14,.16,.56,1)
  const merged = mergeGeometries(parts)
  const paper = new Float32Array(gifts.flatMap(g => g.color.toArray()))
  merged.setAttribute('paper', new THREE.InstancedBufferAttribute(paper, 3))
  for (const part of parts) part.dispose()
  return merged
}

export function LargeGifts({state}: {state: TreeState}) {
  const { shapeAmount } = useContext(ShapeContext)
  const ref = useRef<THREE.InstancedMesh>(null)
  const geometry = useMemo(packageGeometry, [])
  useEffect(() => () => geometry.dispose(), [geometry])
  const pose = useMemo(() => new THREE.Object3D(), [])
  const formed = useRef(0)
  useFrame(({ clock }, dt) => {
    const mesh = ref.current
    if (!mesh) return
    const time = clock.elapsedTime
    formed.current = THREE.MathUtils.damp(formed.current, state === 'FORMED' ? 1 : 0, 3.1, Math.min(.1, dt))
    const f = THREE.MathUtils.smoothstep(formed.current, 0, 1)
    gifts.forEach((gift,i) => {
      pose.position.lerpVectors(gift.scatter, gift.tree, f)
      pose.rotation.set(.18, gift.angle + .25 + Math.sin(time*.6+i)*(.7-.63*f), .14*Math.cos(time*.8+i*3))
      pose.scale.setScalar(gift.size * (1 - shapeAmount.value))
      pose.updateMatrix()
      mesh.setMatrixAt(i, pose.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
  })
  return <instancedMesh ref={ref} args={[geometry, undefined, gifts.length]} frustumCulled={false}>
    <shaderMaterial vertexShader={`
      attribute float ribbon;
      attribute vec3 paper;
      varying vec3 tint;
      void main() {
        vec3 n = normalize(normalMatrix * mat3(instanceMatrix) * normal);
        float key = max(0., dot(n,normalize(vec3(-.5,.8,.7))));
        float shine = pow(max(0.,dot(n,normalize(vec3(-.3,.5,1.)))),16.);
        vec3 lid = paper * (position.y > .269 ? 1.18 : 1.);
        tint = mix(lid,vec3(1.,.63,.12),ribbon)*(.53+.72*key);
        tint += vec3(1.,.87,.48)*shine*mix(.09,.65,ribbon);
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position,1.);
      }`}
      fragmentShader={`
        varying vec3 tint;
        void main(){
          gl_FragColor=vec4(tint,1.);
          #include <colorspace_fragment>
        }`}/>
  </instancedMesh>
}
