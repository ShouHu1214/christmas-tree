import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { themes, themeIds, readTheme, type ThemeId } from './themes'
import { Backdrop } from './Backdrop'
import { backgrounds, levels, preference, recommended, type Level, type TreeState } from './settings'
import { PhotoFocus } from './PhotoFocus'
import { usePhotoFocus } from './usePhotoFocus'
import { useRecordMode } from './useRecordMode'
import { useMusic } from './music'
import { Camera } from './Camera'
import { GesturePanel } from './GesturePanel'
import { readBindings, type Action } from './gestureActions'
import { Icon } from './Icon'
import { AlbumPanel } from './AlbumPanel'
import { useAlbum } from './album'
import './App.css'

const forms = [
  ['FORMED', 'tree', '圣诞树'], ['STAR', 'star', '五角星'],
  ['HEART', 'heart', '爱心'], ['GIFT', 'gift', '礼物盒'],
] as const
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
  const [enabled, setEnabled] = useState(false)
  const holdTimer = useRef(0)
  const { recordMode, startRecordingView, stopRecordingView } = useRecordMode()
  const exitingTap = useRef(false)
  const exitTaps = useRef({ count: 0, time: 0 })
  const [reset, setReset] = useState(0)
  const [active, setActive] = useState(!document.hidden)
  const [ready, setReady] = useState(false)
  const [panel, setPanel] = useState<'settings' | 'photos' | 'gestures' | 'forms'>('settings')
  const [actions, setActions] = useState(() => readBindings(preference('gestures', '{}')))
  const [message, setMessage] = useState('')
  const [title, setTitle] = useState(() => preference('title', 'Merry Christmas'))
  const [wish, setWish] = useState(() => preference('wish', '愿所有美好，如约而至'))
  const [dense, setDense] = useState(() => preference('dense', 'false') === 'true')
  const [theme, setTheme] = useState<ThemeId>(() => readTheme(preference('theme','classic')))
  const [background, setBackground] = useState(() => {
    const saved = preference('background', '')
    return (backgrounds.find(([id]) => id === saved) ?? backgrounds[0])[0]
  })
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
  const music = useMusic(active, notify)
  const musicAction = music.playing ? '暂停背景音乐' : '播放背景音乐'
  const { focus, show, release } = usePhotoFocus(album.photos, active)
  const onPhoto = useCallback((holding: boolean) => {
    if (!holding) release('hand')
    else if (!dialog.current?.open) show('hand')
  }, [show, release])
  const finishTouch = useCallback(() => {
    clearTimeout(holdTimer.current)
    touch.current.id = -1
    release('touch')
  }, [release])
  useEffect(() => {
    const interrupt = () => {
      exitTaps.current.count = 0
      finishTouch()
    }
    window.addEventListener('blur', interrupt)
    document.addEventListener('visibilitychange', interrupt)
    return () => {
      window.removeEventListener('blur', interrupt)
      document.removeEventListener('visibilitychange', interrupt)
      clearTimeout(holdTimer.current)
    }
  }, [finishTouch])
  function cancelTouch() {
    if (touch.current.id !== -1) exitTaps.current.count = 0
    finishTouch()
  }
  function enterRecordMode() {
    dialog.current?.close()
    clearTimeout(toast.current)
    setMessage('')
    lastTap.current.time = 0
    exitTaps.current.count = 0
    void startRecordingView()
  }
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
      localStorage.setItem('noel:theme', theme)
      localStorage.setItem('noel:background', background)
      localStorage.setItem('noel:dense', String(dense))
      localStorage.setItem('noel:gestures', JSON.stringify({ version: 2, ...actions }))
    } catch { notify('浏览器禁用了本地存储，本次设置仅临时生效') }
  }, [title, wish, mode, dense, background, theme, actions, notify])
  function openPanel(next: typeof panel) {
    cancelTouch()
    release()
    setPanel(next)
    if (dialog.current) {
      if (!dialog.current.open) dialog.current.showModal()
      dialog.current.scrollTop = 0
    }
  }
  const resetView = useCallback(() => setReset(n => n + 1), [])
  const onGesture = useCallback((action: Action) => {
    if (dialog.current?.open || action === 'WALL') return
    if (action === 'RESET') resetView()
    else if (action !== 'NONE') {
      setSceneState(previous => typeof previous === 'object' && typeof action === 'object' &&
        previous.shape === action.shape ? previous : action)
    }
  }, [resetView])

  const pattern = sceneState !== 'FORMED' && sceneState !== 'CHAOS'
  const classes = [pattern && 'showingPattern', focus?.held && 'viewingPhoto', recordMode && 'recordMode']
  return <main className={classes.filter(Boolean).join(' ')}
    onPointerDownCapture={() => { exitingTap.current = false }}
    onClickCapture={e => {
      // Some touch browsers send the last click to the newly revealed toolbar.
      if (exitingTap.current && e.detail) {
        exitingTap.current = false
        e.preventDefault()
        e.stopPropagation()
      }
    }}>
    <Backdrop background={background}/>
    <div className="stage"
      onPointerDown={e => {
        cancelTouch()
        if (!e.isPrimary || e.button !== 0) {
          lastTap.current.time = exitTaps.current.count = 0
          return
        }
        touch.current = { id: e.pointerId, x: e.clientX, y: e.clientY, time: e.timeStamp }
        holdTimer.current = window.setTimeout(() => {
          lastTap.current.time = exitTaps.current.count = 0
          show('touch')
        }, 360)
      }}
      onPointerMove={e => {
        const start = touch.current
        if (start.id === e.pointerId && Math.hypot(start.x - e.clientX, start.y - e.clientY) > 12) cancelTouch()
      }}
      onPointerCancel={cancelTouch}
      onLostPointerCapture={cancelTouch}
      onContextMenu={e => e.preventDefault()}
      onPointerUp={e => {
        const start = touch.current
        if (start.id !== e.pointerId) return
        finishTouch()
        if (Math.hypot(start.x - e.clientX, start.y - e.clientY) > 10 || e.timeStamp - start.time > 320) {
          exitTaps.current.count = 0
          return
        }
        if (recordMode) {
          const taps = exitTaps.current
          taps.count = e.timeStamp - taps.time <= 500 ? taps.count + 1 : 1
          taps.time = e.timeStamp
          if (taps.count === 4) {
            exitingTap.current = true
            stopRecordingView()
          }
          return
        }
        const prev = lastTap.current
        if (prev.time && e.timeStamp - prev.time < 350 && Math.hypot(prev.x - start.x, prev.y - start.y) < 32) {
          resetView()
          prev.time = 0
        } else lastTap.current = { time: e.timeStamp, x: start.x, y: start.y }
      }}>
      <SceneBoundary>
        <Suspense fallback={null}>
          <Scene theme={theme} background={background} automatic={mode === 'auto'} active={active} {...{ meter, dense, sceneState, reset, quality, motion, onSlow, onReady, notify }} photos={album.photos} />
        </Suspense>
        {!ready && <Loading/>}
      </SceneBoundary>
    </div>
    <header aria-hidden={recordMode}>
      <div className="brand"><Icon name="tree" size={26}/><span>圣诞记忆</span></div>
      <div className="actions">
        <button className="round musicToggle" aria-label={musicAction} title={musicAction}
          aria-pressed={music.playing} disabled={music.busy && !music.playing} onClick={music.toggle}>
          <Icon name={music.playing ? 'pause' : 'music'}/>
        </button>
        <Camera {...{enabled,setEnabled,motion,active,notify,actions,onGesture,onPhoto}}/>
        <button className="round" aria-label="设置" onClick={() => openPanel('settings')}><Icon name="tune"/></button>
      </div>
    </header>
    <div className={sceneState === 'FORMED' ? 'greeting' : 'greeting quiet'}>
      <h1 className={title.length > 18 ? 'long' : ''}>{title || 'Merry Christmas'}</h1>
      {wish && <p><i/>{wish}<i/></p>}
    </div>
    <footer aria-hidden={recordMode}>
      <nav aria-label="圣诞树操作">
        <button onClick={() => openPanel('photos')}><Icon name="photo"/>相册</button>
        <button className="primary" onClick={() => setSceneState(s => s === 'FORMED' ? 'CHAOS' : 'FORMED')}>
          <Icon name={sceneState === 'FORMED' ? 'magic' : 'tree'}/>{sceneState === 'FORMED' ? '散开' : '聚合'}
        </button>
        <button aria-haspopup="dialog" onClick={() => openPanel('forms')}><Icon name="forms"/>形态</button>
        <button onClick={resetView}><Icon name="reset"/>复位</button>
      </nav>
      <p className="tip"><span>单指旋转&emsp;·&emsp;双指缩放&emsp;·&emsp;双击复位</span><span>拖动旋转&emsp;·&emsp;滚轮缩放&emsp;·&emsp;双击复位</span></p>
    </footer>
    {!recordMode && !dialog.current?.open && message && <div role="status" className="toast">{message}</div>}
    <dialog ref={dialog} className={panel === 'forms' ? 'formPicker' : undefined} aria-labelledby="panel-title" onClick={e => {
      if (e.target === e.currentTarget) dialog.current?.close()
    }}>
      {panel === 'forms' ? <div className="formOptions">
        <h2 id="panel-title">选择形态</h2>
        {forms.map(([value, icon, label]) =>
          <button key={value} aria-pressed={sceneState === value} onClick={() => {
            dialog.current?.close()
            setSceneState(value)
          }}><Icon name={icon} size={25}/>{label}</button>)}
      </div> : <div className="sheet">
        <div className="sheetHead">
          {panel === 'gestures' && <button className="round back" aria-label="返回设置" onClick={() => openPanel('settings')}><Icon name="down"/></button>}
          <h2 id="panel-title">{panel === 'settings' ? '圣诞树设置' : panel === 'gestures' ? '手势设置' : '我的相册'}</h2>
          <button className="round" aria-label="关闭" onClick={() => dialog.current?.close()}><Icon name="close"/></button></div>
        {panel === 'settings' ? <>
          <h3 id="background-title">背景</h3>
          <div className="skies" role="group" aria-labelledby="background-title">
            {backgrounds.map(([id, name]) =>
              <button key={id} className={id} aria-pressed={background === id}
                onClick={() => setBackground(id)}>{name}</button>)}
          </div>
          <h3 id="theme-title">圣诞树主题 <span>{themes[theme].name}</span></h3>
          <div className="themes" role="group" aria-labelledby="theme-title">
            {themeIds.map(id => <button key={id} aria-pressed={id === theme}
              onClick={() => setTheme(id)} title={themes[id].name}>
              <i aria-hidden="true" className={id}/>{themes[id].label}
            </button>)}
          </div>
          <section className="music" aria-labelledby="music-heading">
            <h3 id="music-heading">背景音乐 <small>单曲循环 · 仅存本机</small></h3>
            <div className="musicLine">
              <button className="track" onClick={music.toggle} disabled={music.busy && !music.playing}
                aria-label={music.playing ? '暂停曲目' : '播放曲目'}>
                <Icon name={music.playing ? 'pause' : 'play'} size={19}/>
                <span title={music.name || '雪夜圆舞曲'}>{music.name || '雪夜圆舞曲'}</span>
              </button>
              <label className="upload">
                <Icon name="plus" size={16}/>{music.busy ? '读取中' : music.name ? '换一首' : '导入音乐'}
                <input type="file" accept="audio/*,.mp3,.m4a,.wav,.aac,.ogg,.flac" disabled={music.busy}
                  onChange={event => {
                    const file = event.target.files?.[0]
                    event.target.value = ''
                    if (file) void music.change(file)
                  }}/>
              </label>
            </div>
            <div className="musicLevel">
              <Icon name="speaker" size={18}/>
              {music.adjustable ? <input aria-label="音乐音量" type="range" min="0" max="100" defaultValue={Math.round(music.level*100)}
                onChange={event => music.volume(event.target.valueAsNumber/100)}/> : <small>请用设备音量键调节</small>}
              {music.name && <button disabled={music.busy} onClick={() => void music.change(null)}>恢复内置</button>}
            </div>
          </section>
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
          <label className="density"><input type="checkbox" checked={dense} onChange={e => setDense(e.target.checked)}/>密集挂饰（最多 16 颗星星）</label>
          <button className="toGestures" onClick={() => openPanel('gestures')}>
            <Icon name="hand"/>手势设置<Icon name="down" size={16}/>
          </button>
          <button className="toGestures recordButton" onClick={enterRecordMode} aria-label="录屏模式">
            <Icon name="record"/>录屏模式<small>连点四次退出</small>
          </button>
          <p className="note">全屏展示，隐藏按钮和相机小窗。请用系统录屏保存视频。</p>
        </> : panel === 'gestures' ? <GesturePanel actions={actions} onChange={setActions} onPreview={shape => {
          dialog.current?.close()
          onGesture({ shape })
        }}/> : <AlbumPanel {...album} preview={index => {
          dialog.current?.close()
          show('album', index)
        }}/> }
        {message && <div className="inline" role="status">{message}</div>}
      </div>}
    </dialog>
    {focus && <PhotoFocus key={focus.key} focus={focus} theme={theme}/>}
  </main>
}
