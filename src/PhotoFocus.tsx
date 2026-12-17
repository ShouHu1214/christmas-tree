import { useLayoutEffect, useRef } from 'react'
import type { Focus } from './usePhotoFocus'
import { starCanvas } from './starLights'
import './PhotoFocus.css'

// The same instance stays mounted while the photo flies back into the scene.
export function PhotoFocus({ focus }: { focus: Focus }) {
  const image = useRef<HTMLImageElement>(null)
  useLayoutEffect(() => {
    const source = focus.image
    const url = source ? URL.createObjectURL(source) : starCanvas(focus.index).toDataURL()
    image.current!.src = url
    return () => { if (source) URL.revokeObjectURL(url) }
  }, [focus.image, focus.index])
  return <div className={'photoFocus' + (focus.held ? '' : ' returning')}>
    <div className={focus.image ? 'keepsake' : 'keepsake starPreview'}>
      <img ref={image} alt={focus.image ? '照片 ' + (focus.index + 1) : '五彩星光'} draggable={false}/>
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
