import { useEffect, useRef, useState } from 'react'
import type { GestureRecognizer } from '@mediapipe/tasks-vision'
import { Icon } from './Icon'
import type { Motion, TreeState } from './settings'

interface Props {
  active: boolean
  motion: Motion
  onGesture: (state: TreeState) => void
  notify: (message: string) => void
}

const source = new URL(import.meta.env.BASE_URL + 'vision/', document.baseURI).href
const stop = (stream?: MediaStream) => stream?.getTracks().forEach(track => track.stop())

export function Camera({ active, motion, onGesture, notify }: Props) {
  const [enabled, setEnabled] = useState(false)
  const [folded, setFolded] = useState(false)
  const [status, setStatus] = useState('')
  const video = useRef<HTMLVideoElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const pending = useRef<Promise<MediaStream> | null>(null)

  function request() {
    return navigator.mediaDevices.getUserMedia({video: {
      facingMode: { ideal: 'user' }, width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 24 }
    }, audio: false})
  }
  function toggle() {
    if (enabled) { setEnabled(false); return }
    if (!isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      notify('相机需要 HTTPS 和浏览器支持，可继续触控操作')
      return
    }
    // Start permission request inside the click handler, before importing the model.
    try {
      pending.current = request()
      pending.current.catch(() => {})
      setEnabled(true)
      setFolded(window.innerWidth < 700 || window.innerHeight < 500)
    } catch { notify('相机不可用，可继续触控操作') }
  }

  useEffect(() => {
    if (!enabled || !active) {
      if (pending.current) void pending.current.then(stop, () => {})
      pending.current = null
      return
    }
    const player = video.current!
    const overlay = canvas.current!
    let closed = false
    let stream: MediaStream | undefined
    let model: GestureRecognizer | undefined
    let raf = 0, timer = 0, last = -100, frame = -1
    function release() {
      closed = true
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      motion.current = { x: 0, y: 0 }
      if (player.srcObject === stream) player.srcObject = null
      stop(stream)
      model?.close()
      model = undefined
    }
    function fail(reason: string) {
      if (closed) return
      release()
      setEnabled(false)
      notify(reason + '，可继续触控操作')
    }
    async function start() {
      setStatus('等待相机授权')
      const permission = pending.current
      pending.current = null
      try {
        stream = await (permission ?? request())
        if (closed) { stop(stream); return }
        stream.getVideoTracks()[0].onended = () => fail('相机已停止')
        player.srcObject = stream
        await player.play()
      } catch { fail('相机未获授权或不可用'); return }
      if (closed) return
      setStatus('加载手势模型…')
      timer = window.setTimeout(() => {
        setStatus('加载较慢，可先触控')
        timer = window.setTimeout(() => fail('手势模型加载超时'), 55000)
      }, 6000)
      try {
        const { GestureRecognizer, FilesetResolver, DrawingUtils } = await import('@mediapipe/tasks-vision')
        const vision = await FilesetResolver.forVisionTasks(source.slice(0, -1))
        if (closed) return
        const load = (delegate: 'GPU' | 'CPU') => GestureRecognizer.createFromOptions(vision, {
          baseOptions: { modelAssetPath: source + 'gesture_recognizer.task', delegate },
          runningMode: 'VIDEO', numHands: 1
        })
        let instance: GestureRecognizer
        try { instance = await load('GPU') }
        catch { if (closed) return; instance = await load('CPU') }
        if (closed) { instance.close(); return }
        model = instance
        clearTimeout(timer)
        setStatus('张手散开 · 握拳聚合')
        const ctx = overlay.getContext('2d')
        const draw = ctx && new DrawingUtils(ctx)
        function predict(now: number) {
          if (!model || closed) return
          if (now - last > 85 && player.readyState >= 2 && player.currentTime !== frame) {
            last = now
            frame = player.currentTime
            try {
              const result = model.recognizeForVideo(player, now)
              const gesture = result.gestures[0]?.[0]
              if (gesture?.score > .4) {
                if (gesture.categoryName === 'Open_Palm') onGesture('CHAOS')
                if (gesture.categoryName === 'Closed_Fist') onGesture('FORMED')
              }
              const points = result.landmarks[0]
              const axis = (n: number) => Math.abs(n) < .1 ? 0 : n
              motion.current = points ? {x: axis(.5 - points[0].x) * 4, y: axis(points[9].y - .5) * 2} : {x:0,y:0}
              if (ctx && draw && overlay.clientWidth) {
                ctx.clearRect(0,0,overlay.width,overlay.height)
                if (points) {
                  draw.drawConnectors(points, GestureRecognizer.HAND_CONNECTIONS, {color:'#ffe38f',lineWidth:2})
                  draw.drawLandmarks(points, {color:'#fff',radius:2})
                }
              }
            } catch { fail('识别暂停'); return }
          }
          raf = requestAnimationFrame(predict)
        }
        raf = requestAnimationFrame(predict)
      } catch { fail('手势资源未加载，请联网后重试') }
    }
    void start()
    return release
  }, [enabled, active, motion, notify, onGesture])

  return <>
    <button onClick={toggle} aria-pressed={enabled}><Icon name="hand"/>{enabled ? '关闭手势' : '开启手势'}</button>
    {enabled && <aside className={'preview' + (folded ? ' folded' : '')}>
      <video ref={video} playsInline muted autoPlay />
      <canvas ref={canvas} width="320" height="240"/>
      <button aria-label={folded ? '展开预览' : '收起预览'} onClick={() => setFolded(v => !v)}>
        {folded ? (status.startsWith('张手') ? '显示预览' : status) : status}<Icon name={folded ? 'up' : 'down'} size={15}/></button>
    </aside>}
  </>
}
