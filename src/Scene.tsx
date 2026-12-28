import { useState, useRef, useLayoutEffect, useSyncExternalStore, type ComponentRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import type { Background, SceneProps } from './settings'
import { ShapeContext, useShapeTransition } from './shape'
import type { ThemeId } from './themes'
import { ThemeContext, useThemeTransition } from './TreeTheme'
import { Sky } from './Sky'
import { TopStar } from './Star'
import { Foliage } from './Foliage'
import { LargeGifts } from './LargeGifts'
import { Decorations } from './Decorations'
import { FairyLights } from './FairyLights'
import { PhotoOrnaments } from './PhotoOrnaments'

// Keep the initial framing clear of the title and the controls, even in narrow portrait.
function View({ reset, motion, sceneState, onReady, quality, active, adjust, meter }: SceneProps & {adjust:(fps: number)=>void}) {
  const orbit = useRef<ComponentRef<typeof OrbitControls>>(null)
  const camera = useThree(s => s.camera)
  const size = useThree(s => s.size)
  const frames = useRef({ elapsed: 0, count: 0, warmup: 2 })
  const busy = useRef(false)
  const velocity = useRef({ x: 0, y: 0 })
  const report = useRef({ elapsed: 0, count: 0 })
  useLayoutEffect(() => {
    const controls = orbit.current
    if (!controls) return
    const aspect = size.width / size.height
    const sideways = size.height <= 540 && aspect > 1
    const top = document.querySelector('.greeting')?.getBoundingClientRect().bottom ?? 120
    const bottom = document.querySelector('footer')?.getBoundingClientRect().top ?? size.height - 110
    const maxHeight = Math.min(bottom - 27, size.height - top - 24) * 2 - size.height
    const fraction = sideways ? .81 : Math.min(.64, Math.max(.34, maxHeight / size.height))
    const dist = Math.max(26 / fraction, 23.5 / aspect) / (2 * Math.tan(Math.PI / 8))
    controls.minDistance = 12
    controls.maxDistance = Math.max(125, dist * 2)
    controls.enableDamping = false
    controls.update()
    controls.target.set(0, 1, 0)
    camera.position.set(0, 1 + dist * .085, dist)
    controls.update()
    controls.enableDamping = true
    controls.saveState()
    velocity.current.x = velocity.current.y = 0
    busy.current = false
  }, [size.width, size.height, camera, reset])
  useLayoutEffect(() => {
    frames.current = { elapsed: 0, count: 0, warmup: 2 }
    report.current.elapsed = report.current.count = 0
  }, [quality, active])
  useLayoutEffect(() => {
    const id = requestAnimationFrame(onReady)
    return () => cancelAnimationFrame(id)
  }, [onReady])

  useFrame((_, delta) => {
    const dt = Math.min(.1, delta)
    const controls = orbit.current
    if (controls && !busy.current) {
      const v = velocity.current
      const speed = sceneState === 'FORMED' || sceneState === 'CHAOS' ? 1 : .34
      v.x = THREE.MathUtils.damp(v.x, motion.current.x * speed, 11, dt)
      v.y = THREE.MathUtils.damp(v.y, motion.current.y * speed, 11, dt)
      const turn = Math.abs(v.x) > .008, tilt = Math.abs(v.y) > .008
      controls.autoRotate = !turn && !tilt && sceneState === 'FORMED'
      controls.autoRotateSpeed = .42 * dt * 60
      if (turn) controls.setAzimuthalAngle(controls.getAzimuthalAngle() + v.x * dt)
      if (tilt) controls.setPolarAngle(controls.getPolarAngle() + v.y * dt)
    }
    const counter = report.current
    counter.elapsed += delta
    counter.count++
    if (counter.elapsed >= 1) {
      if (meter.current) meter.current.textContent = Math.round(counter.count / counter.elapsed) + ' FPS'
      counter.elapsed = counter.count = 0
    }
    const sample = frames.current
    if (sample.warmup > 0) { sample.warmup -= dt; return }
    sample.elapsed += Math.min(delta, .25)
    sample.count++
    // React to sustained sub-30 fps sooner. Keep a longer window for small
    // dips and recovery so a single transition cannot make the quality pump.
    if (sample.elapsed >= 4 || (sample.elapsed >= 1.8 && sample.count < 30 * sample.elapsed)) {
      adjust(sample.count / sample.elapsed)
      frames.current = { elapsed: 0, count: 0, warmup: 1 }
    }
  })
  return <OrbitControls ref={orbit} enablePan={false} enableZoom autoRotateSpeed={.42}
    rotateSpeed={.58} dampingFactor={.12} minPolarAngle={.45} maxPolarAngle={Math.PI / 1.7}
    onStart={() => { busy.current = true }} onEnd={() => { busy.current = false }} />
}

function watchViewport(update: () => void) {
  window.addEventListener('resize', update)
  return () => window.removeEventListener('resize', update)
}

export default function Scene({background, theme, ...props}: SceneProps & { background: Background; theme: ThemeId }) {
  const { quality, active, automatic, onSlow } = props
  const [cut, setCut] = useState(0)
  const [economy, setEconomy] = useState(false)
  // Supersample small, low-DPI crystal views in the existing canvas. The
  // pixel budget only limits extra samples, never the native resolution.
  const maxDpr = useSyncExternalStore(watchViewport, () => {
    const native = window.devicePixelRatio || 1
    const boost = theme === 'crystal' ? Math.min(1.5, Math.sqrt(1_500_000 / (window.innerWidth * window.innerHeight))) : 0
    return Math.min(quality.dpr, Math.max(native, boost))
  })
  const minDpr = Math.min(window.devicePixelRatio || 1, quality.bloom ? 1.35 : 1)
  const ratio = automatic ? Math.max(minDpr, maxDpr - cut) : maxDpr
  const recovery = useRef(0)
  function adjust(fps: number) {
    if (!automatic) return
    // Trim decorative effects before trading away resolution. A severe
    // slowdown still gets the normal resolution adjustment immediately.
    if (fps < 39 && theme !== 'classic' && !economy) {
      setEconomy(true)
      recovery.current = 0
      if (fps >= 30) return
    }
    if (fps < 35 && ratio > minDpr) {
      setCut(Math.min(maxDpr - minDpr, cut + .2))
    } else if (fps < 30) {
      onSlow()
    }
    recovery.current = fps > 54 ? recovery.current + 1 : 0
    if (recovery.current >= 2) {
      recovery.current = 0
      if (cut > 0) setCut(Math.max(0,cut-.1))
      else if (economy) setEconomy(false)
    }
  }
  return <Canvas camera={{ position: [0, 5, 55], fov: 45 }} frameloop={active ? 'always' : 'never'}
    dpr={ratio} gl={{ alpha: true, antialias: false, toneMapping: THREE.ReinhardToneMapping }}>
    <View {...props} adjust={adjust} />
    <Tree theme={theme} economy={automatic && economy} background={background} {...props}/>
    <Sky background={background} quality={quality}/>
  </Canvas>
}

function Tree({theme,background,economy,...props}: SceneProps & {theme: ThemeId; background: Background; economy: boolean}) {
  const colors = useThemeTransition(theme, props.quality, economy)
  const { sceneState, quality } = props
  const shape = useShapeTransition(sceneState, props.notify, props.reset)
  return <ThemeContext.Provider value={colors}><ShapeContext.Provider value={shape}>
    <Foliage state={sceneState} quality={quality} background={background} economy={economy} />
    <PhotoOrnaments {...props} />
    <Decorations quality={quality} state={sceneState} />
    <LargeGifts state={sceneState} />
    <FairyLights quality={quality} state={sceneState} />
    <TopStar state={sceneState} />
  </ShapeContext.Provider></ThemeContext.Provider>
}
