import { createContext, useLayoutEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { randomSeries } from './layout'
import type { TreeState } from './settings'

// One texel per particle. RG stores a new destination and BA the previous one.
// Upload only on text changes, leaving normal tree rendering free of CPU sampling.
function sampleShape(text: string, texture: THREE.DataTexture, mix: number) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return false
  canvas.width = 512
  canvas.height = 256
  const family = '"Microsoft YaHei", "PingFang SC", sans-serif'
  ctx.font = 'bold 180px ' + family
  const size = Math.min(180, Math.floor(180 * 498 / Math.max(1, ctx.measureText(text).width)))
  ctx.font = 'bold ' + size + 'px ' + family
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, 256, 128, 498)
  const pixels = ctx.getImageData(0, 0, 512, 256).data
  const filled = []
  let x0 = 512, x1 = 0, y0 = 256, y1 = 0
  for (let offset = 0; offset < pixels.length; offset += 4) {
    if (pixels[offset + 3] < 100) continue
    const pos = offset / 4, x = pos % 512, y = Math.floor(pos / 512)
    x0 = Math.min(x0, x)
    y0 = Math.min(y0, y)
    x1 = Math.max(x1, x)
    y1 = Math.max(y1, y)
    filled.push(pos)
  }
  if (!filled.length) return false
  const scale = 238 / Math.max(1, x1 - x0 + 1, y1 - y0 + 1)
  const rand = randomSeries(3214)
  const data = texture.image.data as Uint8Array
  for (let i = 0; i < data.length; i += 4) {
    const pos = filled[Math.floor(rand() * filled.length)]
    data[i+2] += (data[i] - data[i+2]) * mix
    data[i+3] += (data[i+1] - data[i+3]) * mix
    data[i] = 128 + (pos % 512 + rand() - .5 - (x1+x0)/2) * scale
    data[i+1] = 128 + ((y1+y0)/2 + rand() - .5 - Math.floor(pos / 512)) * scale
  }
  texture.needsUpdate = true
  return true
}

function createTransition() {
  return {
    shapeAmount: { value: 0 },
    pattern: { value: null as THREE.DataTexture | null },
    progress: { value: 1 },
    text: '',
    raw: 0,
  }
}
export const ShapeContext = createContext(createTransition())

export function useShapeTransition(state: TreeState, notify: (message: string) => void) {
  const shape = useMemo(createTransition, [])
  const text = typeof state === 'object' ? state.shape.trim() : ''
  useLayoutEffect(() => {
    if (!text || text === shape.text) return
    const texture = shape.pattern.value ?? new THREE.DataTexture(new Uint8Array(256*256*4), 256, 256)
    if (!sampleShape(text, texture, shape.progress.value)) {
      notify('此图案无法显示，请换一个文字或符号')
      return
    }
    shape.pattern.value = texture
    shape.progress.value = shape.raw > .05 ? 0 : 1
    shape.text = text
  }, [shape, text, notify])
  useLayoutEffect(() => () => shape.pattern.value?.dispose(), [shape])
  useFrame((_, delta) => {
    const dt = Math.min(.1, delta)
    const target = text && text === shape.text ? 1 : 0
    shape.raw = THREE.MathUtils.damp(shape.raw, target, 4, dt)
    shape.shapeAmount.value = THREE.MathUtils.smoothstep(shape.raw, .003, .997)
    shape.progress.value = THREE.MathUtils.damp(shape.progress.value, 1, 4.8, dt)
  }, -2)
  return shape
}
