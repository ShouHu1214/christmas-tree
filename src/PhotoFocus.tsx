import { useLayoutEffect, useRef } from 'react'
import type { Focus } from './usePhotoFocus'
import './PhotoFocus.css'

// The same instance stays mounted while the photo flies back into the scene.
export function PhotoFocus({ focus }: { focus: Focus }) {
  const image = useRef<HTMLImageElement>(null)
  useLayoutEffect(() => {
    const source = focus.image
    const url = typeof source === 'string' ? source : URL.createObjectURL(source)
    image.current!.src = url
    return () => { if (typeof source !== 'string') URL.revokeObjectURL(url) }
  }, [focus.image])
  return <div className={'photoFocus' + (focus.held ? '' : ' returning')}>
    <div className="keepsake">
      <img ref={image} alt={'照片 ' + (focus.index + 1)} draggable={false}/>
      <div className="goldDust" aria-hidden="true">
        {Array.from({ length: 34 }, (_, i) => {
          const angle = i * 2.4, r = 52 + (i * 7 % 13)
          return <i key={i} style={{
            left: 50 + r * Math.cos(angle) + '%', top: 50 + r * Math.sin(angle) + '%',
            animationDelay: -(i * .31 % 2.1) + 's',
          }}/>
        })}
      </div>
    </div>
  </div>
}
