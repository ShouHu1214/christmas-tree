import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { decode } from './album'
import type { SceneProps } from './settings'

declare const __DEFAULT_PHOTOS__: string[]
const defaults = __DEFAULT_PHOTOS__.map(file => import.meta.env.BASE_URL + 'photos/' + file)

// Each atlas has a bounded memory footprint. Update the GPU only once after decoding.
export function PhotoOrnaments({ photos, quality, sceneState, notify, dense }: SceneProps) {
  const mesh = useRef<THREE.InstancedMesh>(null)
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
      const tile = Math.min(384, Math.floor((quality.bloom ? 4096 : 2048) / side))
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
  }, [sources, quality, side, notify])
  useEffect(() => () => atlas?.texture.dispose(), [atlas])
  const data = useMemo(() => Array.from({length:count}, (_, i) => {
    const y = 7 - (i + .3) / count * 17.5
    const r = (11 - y) / 22 * 9 + .62
    const theta = i * 2.4 + .18
    const tree = new THREE.Vector3(r * Math.sin(theta), y, r * Math.cos(theta))
    const chaos = new THREE.Vector3(Math.random() * 32 - 16, Math.random() * 26 - 13, Math.random() * 30 - 14)
    return { tree, chaos, pos: tree.clone(), theta, tilt: Math.sin(i*19) * .25 }
  }), [count])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useFrame(({clock}, delta) => {
    if (!mesh.current) return
    const formed = sceneState === 'FORMED'
    const time = clock.elapsedTime
    data.forEach(({ pos, tree, chaos, theta, tilt }, i) => {
      pos.lerp(formed ? tree : chaos, 1 - Math.exp(-delta * 2.6))
      dummy.position.copy(pos)
      dummy.rotation.set(-.1, formed ? theta : Math.sin(i + time * .45), tilt + .05 * Math.sin(time + i))
      dummy.scale.setScalar(formed ? dense ? 1.1 : (photos.length ? 1.75 : 1.03) * Math.min(1, Math.sqrt(32 / count)) : 2.35)
      dummy.updateMatrix()
      mesh.current!.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })
  if (!atlas || !side) return null
  return <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
    <planeGeometry args={[1,1.16]}/>
    <shaderMaterial key={atlas.texture.uuid} side={THREE.DoubleSide} uniforms={{ sheet: {value:atlas.texture}, cols:{value:atlas.side}, total:{value:atlas.total} }}
      vertexShader={`
        varying vec2 coord; varying float tile;
        void main(){
          tile = float(gl_InstanceID); coord = uv;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
        }`}
      fragmentShader={`
        uniform sampler2D sheet; uniform float cols, total;
        varying vec2 coord; varying float tile;
        void main() {
          float index = mod(floor(tile + .5),total);
          vec2 local = vec2(gl_FrontFacing ? coord.x : 1.-coord.x, 1.-coord.y);
          vec2 cell = vec2(mod(index,cols),floor(index/cols));
          gl_FragColor = texture2D(sheet, (cell + .01 + local * .98) / cols);
          #include <colorspace_fragment>
        }`}/>
  </instancedMesh>
}
