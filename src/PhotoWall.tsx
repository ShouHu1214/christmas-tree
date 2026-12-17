import { useLayoutEffect, useRef } from 'react'
import { defaults } from './album'
import type { Photo } from './settings'
import type { WallCommand } from './wallGestures'
import { Icon } from './Icon'
import './PhotoWall.css'

interface Props {
  photos: Photo[]
  title: string
  index: number
  direction: number
  enabled: boolean
  onCommand: (command: WallCommand) => void
  onSelect: (index: number) => void
}

function Print({ source, alt = '' }: { source: Blob | string; alt?: string }) {
  const image = useRef<HTMLImageElement>(null)
  useLayoutEffect(() => {
    const url = typeof source === 'string' ? source : URL.createObjectURL(source)
    image.current!.src = url
    return () => { if (typeof source !== 'string') URL.revokeObjectURL(url) }
  }, [source])
  return <img ref={image} alt={alt} draggable={false} onLoad={({ currentTarget: img }) => {
    if (alt) img.parentElement?.style.setProperty('--aspect', String(img.naturalWidth / img.naturalHeight))
  }}/>
}

export function PhotoWall({ photos, title, index, direction, enabled, onCommand, onSelect }: Props) {
  const modal = useRef<HTMLDialogElement>(null)
  const start = useRef<{ id: number; x: number; y: number } | null>(null)
  const count = photos.length || defaults.length
  const wrap = (i: number) => ((i % count) + count) % count
  const current = wrap(index)
  const source = (i: number) => photos[wrap(i)]?.blob ?? defaults[wrap(i)]
  const first = Math.max(0, Math.min(current - 2, count - 5))
  const number = (value: number) => String(value).padStart(2, '0')
  const close = () => onCommand('CLOSE')
  useLayoutEffect(() => {
    const element = modal.current!
    element.showModal()
    return () => element.close()
  }, [])

  return <dialog ref={modal} className="wall" aria-labelledby="wall-title"
    onCancel={event => { event.preventDefault(); close() }}
    onKeyDown={e => {
      if (count < 2) return
      if (e.key === 'ArrowLeft') onCommand('PREVIOUS')
      if (e.key === 'ArrowRight') onCommand('NEXT')
    }}>
    <div className="wallTop">
      <h2 id="wall-title"><Icon name="photo" size={23}/>照片墙</h2>
      <button className="round" aria-label="关闭照片墙" onClick={close}><Icon name="close"/></button>
    </div>
    <div className="prints"
      onPointerDown={e => {
        if (!e.isPrimary || e.button !== 0) { start.current = null; return }
        start.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerCancel={() => { start.current = null }}
      onPointerUp={e => {
        const from = start.current
        start.current = null
        if (!from || e.pointerId !== from.id || count < 2) return
        const dx = e.clientX - from.x, dy = e.clientY - from.y
        if (Math.abs(dx) >= 38 && Math.abs(dx) > Math.abs(dy) * 1.3) onCommand(dx < 0 ? 'NEXT' : 'PREVIOUS')
      }}>
      <svg className="garland" viewBox="0 0 400 64" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-5 4 Q200 116 405 4" fill="none" stroke="#e7be72" strokeWidth=".85"/>
        {[.035,.12,.215,.31,.41,.59,.69,.785,.88,.965].map(t =>
          <circle key={t} cx={-5 + 410*t} cy={4 + 224*t*(1-t)} r="2.6" fill="#ffedb6"/>)}
      </svg>
      {count > 1 && <>
        <div className="sidePrint before"><Print source={source(index - 1)}/></div>
        <div className="sidePrint after"><Print source={source(index + 1)}/></div>
      </>}
      <figure className={'mainPrint' + (direction > 0 ? ' fromRight' : direction < 0 ? ' fromLeft' : '')}
        key={count === 1 ? 0 : index}>
        <Print source={source(index)} alt={'照片 ' + (current + 1)}/>
        <figcaption>{title || 'Merry Christmas'}</figcaption>
      </figure>
    </div>
    <div className="wallBottom">
      {count > 1 && <div className="wallStrip">
        {Array.from({ length: Math.min(count, 5) }, (_, i) => first+i).map(i =>
          <button key={i} aria-label={'第 ' + (i+1) + ' 张'} aria-current={i === current} onClick={() => onSelect(i)}>
            <Print source={source(i)}/>
          </button>)}
      </div>}
      <div className="wallPager">
        {count > 1 && <button className="round" aria-label="上一张" onClick={() => onCommand('PREVIOUS')}><Icon name="down"/></button>}
        <span aria-live="polite" aria-atomic="true"><b>{number(current+1)}</b> / {number(count)}</span>
        {count > 1 && <button className="round" aria-label="下一张" onClick={() => onCommand('NEXT')}><Icon name="down"/></button>}
      </div>
      <p>{count > 1 ? (enabled ? '左右挥手或滑动翻页' : '左右滑动翻页') : '在相册添加更多照片即可翻页'}{enabled && ' · 握拳关闭'}</p>
    </div>
  </dialog>
}
