import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Detector } from './handModel'
import { makeDetector } from './detector'
import { gestureAssets } from './handAssets'
import { trackHands } from './handFrames'
import { Icon } from './Icon'
import type { Motion } from './settings'
import type { Action, Bindings } from './gestureActions'

interface Props {
  active: boolean
  enabled: boolean
  setEnabled: (enabled: boolean) => void
  onPhoto: (holding: boolean) => void
  motion: Motion
  actions: Bindings
  onGesture: (action: Action) => void
  notify: (message: string) => void
}

const stop = (stream?: MediaStream) => stream?.getTracks().forEach(track => track.stop())

export function Camera({ active, motion, actions, onGesture, notify, enabled, setEnabled, onPhoto }: Props) {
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
      let starting = false
      try {
        const { tasks, files } = await gestureAssets(value => {
          clearTimeout(timer)
          setStatus(value)
          timer = window.setTimeout(() => fail('手势下载停滞，请检查网络后重开手势'), 65000)
        }, controller.signal)
        if (closed) return
        clearTimeout(timer)
        starting = true
        setStatus('启动手势识别…')
        timer = window.setTimeout(() => fail('识别引擎启动超时，请重开手势'), 40000)
        const instance = await makeDetector(tasks, files, controller.signal, setStatus)
        if (closed) { instance.close(); return }
        model = instance
        clearTimeout(timer)
        stopTracking = trackHands({
          player, overlay, vision: tasks, model, motion, bindings, onGesture, onPhoto, status: setStatus, fail
        })
      } catch {
        fail(starting ? '识别引擎启动失败，请尝试系统浏览器或 Chrome' : '手势资源下载失败，请联网后重开手势')
      }
    }
    void start()
    return release
  }, [enabled, active, motion, notify, onGesture, setEnabled, onPhoto])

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
