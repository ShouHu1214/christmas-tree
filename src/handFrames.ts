import type { Detector } from './handModel'
import type { Motion } from './settings'
import { fingerMask, gestures, handPose, isPinch, photoTracker, poseTracker } from './hand'
import { actionLabel, assigned, type Bindings, type Action } from './gestureActions'

type Vision = typeof import('@mediapipe/tasks-vision')
interface Loop {
  player: HTMLVideoElement
  overlay: HTMLCanvasElement
  vision: Vision
  model: Detector
  motion: Motion
  bindings: { current: Bindings }
  onGesture: (action: Action) => void
  onPhoto: (holding: boolean) => void
  status: (text: string) => void
  fail: (reason: string) => void
}

export function trackHands({ player, overlay, vision, model, motion, bindings, onGesture, onPhoto, status, fail }: Loop) {
  // Read a modest CPU-backed image. Some Android camera textures show up on
  // screen but are black when imported directly into a second WebGL context.
  const buffer = document.createElement('canvas')
  const capture = buffer.getContext('2d', { willReadFrequently: true, alpha: false })
  const ctx = overlay.getContext('2d')
  const draw = ctx && new vision.DrawingUtils(ctx)
  const confirm = poseTracker()
  const trackPhoto = photoTracker(onPhoto)
  let showing = false, pinchHeld = false, suppressPalm = false
  let overlayDrawn = false
  let accepted: string | null = null
  let raf = 0, last = -100, missed = 0, errors = 0
  let lastFrame = performance.now(), direct = !capture
  let zoom = 1, blank = 0
  const idle = () => { motion.current.x = motion.current.y = 0 }

  let stopped = false
  async function processFrame(now: number) {
    const width = player.videoWidth, height = player.videoHeight
    if (!width || !height || player.readyState < 2) {
      idle()
      showing = trackPhoto(null, now)
      if (now - lastFrame > 8000) throw Error('相机没有输出画面')
      status('等待相机画面')
      return
    }
    lastFrame = now
    const scale = Math.min(1, 512 / Math.max(width, height))
    const w = Math.round(width * scale), h = Math.round(height * scale)
    if (w !== buffer.width || h !== buffer.height) {
      overlay.width = buffer.width = w
      overlay.height = buffer.height = h
      player.style.aspectRatio = overlay.style.aspectRatio = w + ' / ' + h
    }
    let input: ImageData | HTMLVideoElement = player
    if (capture && !direct) {
      const crop = 1 / zoom
      capture.drawImage(player, width*(1-crop)/2, height*(1-crop)/2, width*crop, height*crop, 0, 0, w, h)
      input = capture.getImageData(0, 0, w, h)
      let visible = false
      for (let p = 0; p < input.data.length; p += 1028) {
        if (input.data[p] + input.data[p+1] + input.data[p+2] > 42) { visible = true; break }
      }
      blank = visible ? 0 : blank + 1
      if (blank >= 10) {
        direct = true
        input = player
        zoom = 1
      }
    }

    const result = await model.detect(input, now)
    if (stopped) return
    const hand = result.landmarks[0]
    // Only dirty the transparent preview layer when a skeleton was on it.
    if (overlayDrawn) {
      ctx?.clearRect(0, 0, w, h)
      overlayDrawn = false
    }
    if (!hand || hand.length < 21) {
      idle()
      confirm(null, now)
      showing = trackPhoto(null, now)
      missed++
      if (!showing && missed >= 4) suppressPalm = false
      if (missed >= 7) accepted = null
      // Search the centre at a second scale for smaller or more distant hands.
      if (!direct && missed % 6 === 0) zoom = zoom === 1 ? 1.55 : 1
      if (missed >= 3) status(blank >= 10 ? '画面偏暗，请补光' : '请把整只手放入画面')
      return
    }
    missed = 0
    const points = hand.map(p => ({ ...p, x: (p.x - .5) / zoom + .5, y: (p.y - .5) / zoom + .5 }))
    const pose = handPose(points, result.gestures[0]?.[0], w / h)
    const { custom } = bindings.current
    const mask = custom.length && pose !== 'Pinch' ? fingerMask(points, w / h) : null
    const index = mask === null ? -1 : custom.findIndex(c => c.mask === mask && assigned(c.action))
    const binding = custom[index]
    const action = binding ? binding.action : pose ? bindings.current[pose] : 'NONE'
    const name = binding ? '自定' + (index + 1) : pose ? gestures[pose] : ''
    const key = assigned(action) ? (binding ? 'mask-' + mask : pose) : null
    const wasShowing = showing
    const match = action === 'WALL' || (showing && pinchHeld && isPinch(points, w / h, true))
    showing = trackPhoto(match, now)
    if (showing && !wasShowing) pinchHeld = pose === 'Pinch'
    // Releasing the fingertips often looks exactly like the scatter command.
    if (showing && pinchHeld) suppressPalm = true
    else if (!wasShowing && pose !== 'Open_Palm' && pose !== 'Pinch') suppressPalm = false
    if (match || showing || wasShowing || (suppressPalm && pose === 'Open_Palm')) {
      idle()
      confirm(null, now)
      accepted = null
      status(showing ? '松开收回' : match ? '请保持 · ' + name : '再次捏合看下一张')
    } else {
      if (confirm(key, now)) {
        onGesture(action)
        accepted = key
      }
      if (!key) status(name ? name + ' · ' + actionLabel(action) : '已检测到手')
      else if (key !== accepted) status('请保持 · ' + name)
      else status((name === '张掌' || name === '握拳' ? '已' : '') + name + ' · ' + actionLabel(action))
      const axis = (n: number) => Math.abs(n) < .1 ? 0 : n
      motion.current.x = axis(.5 - points[9].x) * 4
      motion.current.y = axis(points[9].y - .5) * 2
    }
    if (ctx && draw && overlay.clientWidth) {
      overlayDrawn = true
      draw.drawConnectors(points, vision.GestureRecognizer.HAND_CONNECTIONS, {color:'#ffcc40',lineWidth:4})
      draw.drawLandmarks(points, {color:'#fff',fillColor:'#fff',radius:4})
    }
  }

  async function tick(now: number) {
    // The video clock can be stationary in an embedded browser. Use the
    // animation clock for monotonic model timestamps even in that case.
    if (now - last >= 88) {
      last = now
      try {
        await processFrame(now)
        errors = 0
      } catch {
        if (stopped) return
        if (!direct) {
          direct = true
          zoom = 1
          status('切换取景方式…')
        } else if (++errors >= 3) {
          fail('浏览器无法读取相机画面，请尝试 Chrome')
          return
        }
      }
    }
    if (!stopped) raf = requestAnimationFrame(tick)
  }
  status('正在检测手掌…')
  raf = requestAnimationFrame(tick)
  return () => {
    stopped = true
    if (showing) onPhoto(false)
    cancelAnimationFrame(raf)
    idle()
    ctx?.clearRect(0, 0, overlay.width, overlay.height)
    draw?.close()
  }
}
