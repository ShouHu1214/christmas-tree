import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Detector } from './handModel'
import { makeDetector } from './detector'
import { trackHands } from './handFrames'
import { Icon } from './Icon'
import type { WallCommand } from './wallGestures'
import type { Motion } from './settings'
import type { Action, Bindings } from './gestureActions'

interface Props {
  active: boolean
  enabled: boolean
  setEnabled: (enabled: boolean) => void
  inWall: boolean
  onWall: (command: WallCommand) => void
  motion: Motion
  actions: Bindings
  onGesture: (action: Action) => void
  notify: (message: string) => void
}

const source = new URL(import.meta.env.BASE_URL + 'vision/', document.baseURI).href
const stop = (stream?: MediaStream) => stream?.getTracks().forEach(track => track.stop())

export function Camera({ active, motion, actions, onGesture, notify, enabled, setEnabled, inWall, onWall }: Props) {
  const wall = useRef(inWall)
  useLayoutEffect(() => { wall.current = inWall }, [inWall])
  const [folded, setFolded] = useState(false)
  const [status, setStatus] = useState('')
  // Editing a binding should neither reacquire the camera nor reload the model.
  const bindings = useRef(actions)
  useLayoutEffect(() => { bindings.current = actions }, [actions])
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
    const controller = new AbortController()
    let model: Detector | undefined
    let timer = 0
    let stopTracking: (() => void) | undefined
    function release() {
      if (closed) return
      closed = true
      controller.abort()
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
        if (closed) return
        const instance = await makeDetector(tasks, source, controller.signal)
        if (closed) { instance.close(); return }
        model = instance
        clearTimeout(timer)
        stopTracking = trackHands({
          player, overlay, vision: tasks, model, motion, bindings, onGesture, wall, onWall, status: setStatus, fail
        })
      } catch { fail('手势资源未加载，请联网后重试') }
    }
    void start()
    return release
  }, [enabled, active, motion, notify, onGesture, setEnabled, onWall])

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
