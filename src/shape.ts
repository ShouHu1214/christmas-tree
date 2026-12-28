import { createContext, useEffect, useLayoutEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { randomSeries } from './layout'
import { band, rows, figureData, warmFigures } from './figures'
import type { TreeState } from './settings'

function sampleShape(text: string) {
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
  const scale = 200 / Math.max(1, x1 - x0 + 1, y1 - y0 + 1)
  const rand = randomSeries(3214)
  const data = new Uint8Array(band*2)
  for (let i = 0; i < band; i += 4) {
    const pos = filled[Math.floor(rand() * filled.length)]
    data[i+2] = 128 + (rand()-.5)*18
    data[i+3] = 175
    data[i+band] = 255
    data[i+band+1] = 155 + rand()*100
    data[i+band+2] = 64 + rand()*110
    data[i+band+3] = 0
    data[i] = 128 + (pos % 512 + rand() - .5 - (x1+x0)/2) * scale
    data[i+1] = 128 + ((y1+y0)/2 + rand() - .5 - Math.floor(pos / 512)) * scale
  }
  return data
}

function createTransition() {
  return {
    shapeAmount: { value: 0 },
    figureMix: { value: 0 },
    turn: { value: new THREE.Matrix3() },
    anchor: new THREE.Quaternion(),
    resting: new THREE.Quaternion(),
    inverse: new THREE.Quaternion(),
    swing: new THREE.Quaternion(),
    angles: new THREE.Euler(),
    matrix: new THREE.Matrix4(),
    lastView: '',
    seconds: 0,
    skew: 0,
    fromFigure: 0,
    toFigure: 0,
    pattern: { value: null as THREE.DataTexture | null },
    progress: { value: 1 },
    key: '',
    elapsed: 1,
    raw: 0,
  }
}
export const ShapeContext = createContext(createTransition())

export function useShapeTransition(state: TreeState, notify: (message: string) => void, reset: number) {
  const shape = useMemo(createTransition, [])
  useEffect(warmFigures, [])
  const text = typeof state === 'object' ? state.shape.trim() : ''
  const figure = typeof state === 'string' && state !== 'FORMED' && state !== 'CHAOS' ? state : null
  const key = figure ?? (text ? 'text:' + text : '')
  useLayoutEffect(() => {
    if (!key || key === shape.key) return
    const target = figure ? figureData(figure) : sampleShape(text)
    if (!target) {
      notify('此图案无法显示，请换一个文字或符号')
      return
    }
    const texture = shape.pattern.value ?? new THREE.DataTexture(new Uint8Array(band*4), 256, rows*4)
    const bytes = texture.image.data as Uint8Array
    // Rebase positions and colours on the currently displayed intermediate
    // state. No previous morph needs to finish before the next one can begin.
    const offset = target.length
    const mix = shape.progress.value
    if (shape.raw > .003) {
      if (mix >= 1) bytes.copyWithin(offset, 0, offset)
      else for (let i=0; i<offset; i++) {
        bytes[i+offset] = Math.round(bytes[i+offset]*(1-mix) + bytes[i]*mix)
      }
    }
    bytes.set(target)
    texture.needsUpdate = true
    shape.pattern.value = texture
    shape.elapsed = shape.raw > .003 ? 0 : 1
    shape.progress.value = shape.elapsed
    shape.toFigure = figure ? 1 : 0
    shape.fromFigure = shape.elapsed ? shape.toFigure : shape.figureMix.value
    shape.key = key
  }, [shape, key, figure, text, notify])
  useLayoutEffect(() => () => shape.pattern.value?.dispose(), [shape])
  useFrame(({camera, size}, delta) => {
    const dt = Math.min(.065, delta)
    const target = key && key === shape.key ? 1 : 0
    shape.raw = THREE.MathUtils.damp(shape.raw, target, 3.4, dt)
    shape.shapeAmount.value = THREE.MathUtils.smoothstep(shape.raw, .003, .997)
    shape.elapsed = Math.min(1, shape.elapsed + dt / .95)
    shape.progress.value = THREE.MathUtils.smoothstep(shape.elapsed, 0, 1)
    shape.figureMix.value = THREE.MathUtils.lerp(shape.fromFigure, shape.toFigure, shape.progress.value)
    // Capture the current viewpoint on entry. Orbit gestures then rotate
    // the entire volume, with a gentle idle sway through the front view.
    if (figure) {
      const view = figure + ':' + reset + ':' + size.width + ':' + size.height
      if (view !== shape.lastView) {
        shape.resting.copy(camera.quaternion)
        if (shape.raw < .24) {
          shape.anchor.copy(shape.resting)
          shape.seconds = 0
        }
        shape.lastView = view
      }
    } else shape.lastView = ''
    if (shape.figureMix.value && shape.shapeAmount.value) {
      shape.anchor.slerp(shape.resting, 1 - Math.exp(-4.2*dt))
      shape.seconds += dt
      const t = shape.seconds
      shape.skew = THREE.MathUtils.damp(shape.skew, shape.key === 'GIFT' ? 1 : 0, 4, dt)
      const yaw = (.5-.22*shape.skew)*Math.sin(.43*t+.42)+.17*shape.skew
      shape.angles.set(.12*Math.sin(.61*t), -yaw, .04*Math.sin(.5*t))
      shape.swing.setFromEuler(shape.angles)
      shape.inverse.copy(camera.quaternion).invert().multiply(shape.anchor).multiply(shape.swing)
      shape.matrix.makeRotationFromQuaternion(shape.inverse)
      shape.turn.value.setFromMatrix4(shape.matrix).multiplyScalar(1.17)
    }
  }, -.5)
  return shape
}

// All tree ornaments and needles use the same view-space surface and timeline.
export const samplePattern = `
  uniform highp sampler2D pattern;
  uniform float progress, figureMix;
  uniform mat3 turn;
  vec4 readPattern(int id, int layer) {
    ivec2 cell = ivec2(id%256,id/256 + layer*${rows});
    vec4 current=texelFetch(pattern,cell,0);
    if(progress>=1.) return current;
    return mix(texelFetch(pattern,cell+ivec2(0,${rows*2}),0),current,progress);
  }
  vec3 patternPoint(vec3 packedPoint, float t) {
    vec3 local=(packedPoint*255.-128.)/12.;
    vec3 origin=(modelViewMatrix*vec4(0.,1.,0.,1.)).xyz;
    if(figureMix>=1.) return origin+turn*local;
    float a=.095*sin(t*.82)*(1.-figureMix);
    local.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*local.xz;
    return origin+mix(local,turn*local,figureMix);
  }
  float depthLight(vec3 viewPoint) {
    float z=viewPoint.z-(modelViewMatrix*vec4(0.,1.,0.,1.)).z;
    return mix(1.,.38+.62*smoothstep(-5.,1.,z),shapeAmount*figureMix);
  }
`
