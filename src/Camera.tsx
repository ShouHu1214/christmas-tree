import { useEffect, useRef, useState } from 'react'
import type { GestureRecognizer } from '@mediapipe/tasks-vision'
import { trackHands } from './handFrames'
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
      setFolded(false)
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
    let timer = 0
    let stopTracking: (() => void) | undefined
    function release() {
      if (closed) return
      closed = true
      stopTracking?.()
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
        const tasks = await import('@mediapipe/tasks-vision')
        const vision = await tasks.FilesetResolver.forVisionTasks(source.slice(0, -1))
        if (closed) return
        const load = (delegate: 'GPU' | 'CPU') => tasks.GestureRecognizer.createFromOptions(vision, {
          baseOptions: { modelAssetPath: source + 'gesture_recognizer.task', delegate },
          runningMode: 'VIDEO', numHands: 1,
          minHandDetectionConfidence: .33, minHandPresenceConfidence: .38, minTrackingConfidence: .4
        })
        let instance: GestureRecognizer
        try { instance = await load('CPU') }
        catch { if (closed) return; instance = await load('GPU') }
        if (closed) { instance.close(); return }
        model = instance
        clearTimeout(timer)
        stopTracking = trackHands({
          player, overlay, vision: tasks, model, motion, onGesture, status: setStatus, fail
        })
      } catch { fail('手势资源未加载，请联网后重试') }
    }
    void start()
    return release
  }, [enabled, active, motion, notify, onGesture])

  return <>
    <button onClick={toggle} aria-pressed={enabled}><Icon name="hand"/>{enabled ? '关闭手势' : '开启手势'}</button>
    {enabled && <aside className={'preview' + (folded ? ' folded' : '')}>
      <video ref={video} playsInline muted autoPlay disablePictureInPicture />
      <canvas ref={canvas} width="320" height="240"/>
      <button aria-label={folded ? '展开预览' : '收起预览'} onClick={() => setFolded(v => !v)}>
        <span role="status">{status}</span><Icon name={folded ? 'up' : 'down'} size={15}/></button>
    </aside>}
  </>
}
