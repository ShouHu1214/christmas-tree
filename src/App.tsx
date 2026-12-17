import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { levels, preference, recommended, type Level, type TreeState } from './settings'
import { Camera } from './Camera'
import { Icon } from './Icon'
import { AlbumPanel } from './AlbumPanel'
import { useAlbum } from './album'
import './App.css'

const Scene = lazy(() => import('./Scene'))

class SceneBoundary extends Component<{children: ReactNode}, {failed: boolean}> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed ? <div className="loading">场景未能加载，请检查网络与 WebGL 2 支持
      <button onClick={() => location.reload()}>重新加载</button></div> : this.props.children
  }
}

function Loading() {
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 7500)
    return () => clearTimeout(timer)
  }, [])
  return <div className="loading" role="status"><Icon name="tree" size={40}/>
    {slow ? '加载时间较长，请检查网络连接' : '正在点亮圣诞树…'}
    {slow && <button onClick={() => location.reload()}>重新加载</button>}</div>
}

export default function GrandTreeApp() {
  const [sceneState, setSceneState] = useState<TreeState>('FORMED')
  const [reset, setReset] = useState(0)
  const [active, setActive] = useState(!document.hidden)
  const [ready, setReady] = useState(false)
  const [panel, setPanel] = useState<'settings' | 'photos'>('settings')
  const [message, setMessage] = useState('')
  const [title, setTitle] = useState(() => preference('title', 'Merry Christmas'))
  const [wish, setWish] = useState(() => preference('wish', '愿所有美好，如约而至'))
  const [dense, setDense] = useState(() => preference('dense', 'false') === 'true')
  const [mode, setMode] = useState<'auto' | Level>(() => {
    const saved = preference('quality', 'auto')
    return saved === 'high' || saved === 'medium' || saved === 'low' ? saved : 'auto'
  })
  const [automatic, setAutomatic] = useState(recommended)
  const quality = levels[mode === 'auto' ? automatic : mode]
  const motion = useRef({ x: 0, y: 0 })
  const dialog = useRef<HTMLDialogElement>(null)
  const toast = useRef(0)
  const meter = useRef<HTMLOutputElement>(null)
  const lastTap = useRef({ time: 0, x: 0, y: 0 })
  const touch = useRef({ id: -1, x: 0, y: 0, time: 0 })
  const notify = useCallback((text: string) => {
    clearTimeout(toast.current)
    setMessage(text)
    toast.current = window.setTimeout(() => setMessage(''), 4200)
  }, [])
  const album = useAlbum(notify)
  const onReady = useCallback(() => setReady(true), [])
  const onSlow = useCallback(() => {
    if (mode === 'auto' && automatic !== 'low') {
      setAutomatic(automatic === 'high' ? 'medium' : 'low')
    }
  }, [mode, automatic])
  useEffect(() => {
    const change = () => setActive(!document.hidden)
    const hide = () => setActive(false)
    document.addEventListener('visibilitychange', change)
    window.addEventListener('pagehide', hide)
    window.addEventListener('pageshow', change)
    return () => {
      document.removeEventListener('visibilitychange', change)
      window.removeEventListener('pagehide', hide)
      window.removeEventListener('pageshow', change)
      clearTimeout(toast.current)
    }
  }, [])
  useEffect(() => {
    try {
      localStorage.setItem('noel:title', title)
      localStorage.setItem('noel:wish', wish)
      localStorage.setItem('noel:quality', mode)
      localStorage.setItem('noel:dense', String(dense))
    } catch { notify('浏览器禁用了本地存储，本次设置仅临时生效') }
  }, [title, wish, mode, dense, notify])
  function openPanel(next: typeof panel) {
    setPanel(next)
    dialog.current?.showModal()
  }
  function resetView() { setReset(n => n + 1) }

  return <main>
    <div className="stage"
      onPointerDown={e => {
        touch.current = { id: e.isPrimary ? e.pointerId : -1, x: e.clientX, y: e.clientY, time: e.timeStamp }
        if (!e.isPrimary) lastTap.current.time = 0
      }}
      onPointerUp={e => {
        const start = touch.current
        if (start.id !== e.pointerId || Math.hypot(start.x - e.clientX, start.y - e.clientY) > 10 || e.timeStamp - start.time > 320) return
        const prev = lastTap.current
        if (prev.time && e.timeStamp - prev.time < 350 && Math.hypot(prev.x - start.x, prev.y - start.y) < 32) {
          resetView()
          prev.time = 0
        } else lastTap.current = { time: e.timeStamp, x: start.x, y: start.y }
      }}>
      <SceneBoundary>
        <Suspense fallback={null}>
          <Scene automatic={mode === 'auto'} {...{ meter, dense, sceneState, reset, active, quality, motion, onSlow, onReady, notify }} photos={album.photos} />
        </Suspense>
        {!ready && <Loading/>}
      </SceneBoundary>
    </div>
    <header>
      <div className="brand"><Icon name="tree" size={26}/><span>圣诞记忆</span></div>
      <div className="actions">
        <Camera {...{motion,active,notify}} onGesture={setSceneState}/>
        <button className="round" aria-label="设置" onClick={() => openPanel('settings')}><Icon name="tune"/></button>
      </div>
    </header>
    <div className={sceneState === 'CHAOS' ? 'greeting quiet' : 'greeting'}>
      <h1 className={title.length > 18 ? 'long' : ''}>{title || 'Merry Christmas'}</h1>
      {wish && <p><i/>{wish}<i/></p>}
    </div>
    <footer>
      <nav aria-label="圣诞树操作">
        <button onClick={() => openPanel('photos')}><Icon name="photo"/>相册</button>
        <button className="primary" onClick={() => setSceneState(s => s === 'CHAOS' ? 'FORMED' : 'CHAOS')}>
          <Icon name={sceneState === 'CHAOS' ? 'tree' : 'magic'}/>{sceneState === 'CHAOS' ? '聚合' : '散开'}
        </button>
        <button onClick={resetView}><Icon name="reset"/>复位</button>
      </nav>
      <p className="tip"><span>单指旋转&emsp;·&emsp;双指缩放&emsp;·&emsp;双击复位</span><span>拖动旋转&emsp;·&emsp;滚轮缩放&emsp;·&emsp;双击复位</span></p>
    </footer>
    {!dialog.current?.open && message && <div role="status" className="toast">{message}</div>}
    <dialog ref={dialog} aria-labelledby="panel-title" onClick={e => {
      if (e.target === e.currentTarget) dialog.current?.close()
    }}>
      <div className="sheet">
        <div className="sheetHead"><h2 id="panel-title">{panel === 'settings' ? '圣诞树设置' : '我的相册'}</h2>
          <button className="round" aria-label="关闭" onClick={() => dialog.current?.close()}><Icon name="close"/></button></div>
        {panel === 'settings' ? <>
          <label>标题<input maxLength={24} value={title} onChange={e => setTitle(e.target.value)} placeholder="Merry Christmas"/></label>
          <label>祝福语<input maxLength={36} value={wish} onChange={e => setWish(e.target.value)} placeholder="写下一句祝福"/></label>
          <h3>画质 <output ref={meter} aria-live="off">测量帧率中…</output></h3>
          <div className="options">
            {(['auto', 'low', 'medium', 'high'] as const).map(k => <button key={k} aria-pressed={mode === k} onClick={() => {
              setMode(k)
              if (k === 'auto') setAutomatic(recommended())
            }}>{k === 'auto' ? '自动' : levels[k].name}</button>)}
          </div>
          <p className="note">当前{quality.name} · {quality.foliage.toLocaleString()} 根松针 · {quality.bloom ? '柔光与星芒' : '轻量柔光'}</p>
          <label className="density"><input type="checkbox" checked={dense} onChange={e => setDense(e.target.checked)}/>经典密集挂饰（{quality.ornaments} 张）</label>
          <p className="note">设置自动保存在此设备。张开手掌散开，握拳聚合，移动手掌可调整视角。</p>
        </> : <AlbumPanel {...album}/> }
        {message && <div className="inline" role="status">{message}</div>}
      </div>
    </dialog>
  </main>
}
