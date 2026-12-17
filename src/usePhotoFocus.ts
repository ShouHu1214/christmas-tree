import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { defaults } from './album'
import type { Photo } from './settings'

type Source = 'hand' | 'touch' | 'album'
export type Focus = { index: number; image: Blob | string; held: boolean; key: number }

export function usePhotoFocus(photos: Photo[], active: boolean) {
  const [focus, setFocus] = useState<Focus | null>(null)
  const owner = useRef<Source | null>(null)
  const album = useRef(photos)
  const next = useRef(0)
  const sequence = useRef(0)
  useLayoutEffect(() => {
    if (album.current !== photos) {
      album.current = photos
      next.current = 0
    }
  }, [photos])
  const release = useCallback((source?: Source) => {
    if (!owner.current || (source && owner.current !== source)) return
    owner.current = null
    setFocus(f => f && { ...f, held: false })
  }, [])
  const show = useCallback((source: Source, selected?: number) => {
    if (owner.current && owner.current !== 'album') return
    const list = album.current
    const count = list.length || defaults.length
    if (!count) return
    const index = (selected ?? next.current) % count
    next.current = (index + 1) % count
    owner.current = source
    setFocus({ index, image: list[index]?.blob ?? defaults[index], held: true, key: ++sequence.current })
  }, [])
  useEffect(() => {
    if (!active) release()
    if (!focus) return
    if (!focus.held) {
      const timer = window.setTimeout(() => setFocus(f => f === focus ? null : f), 460)
      return () => clearTimeout(timer)
    }
    if (owner.current === 'album') {
      const timer = window.setTimeout(() => release('album'), 2600)
      return () => clearTimeout(timer)
    }
  }, [active, focus, release])
  return { focus, show, release }
}
