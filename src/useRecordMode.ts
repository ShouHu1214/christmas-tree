import { useEffect, useRef, useState } from 'react'

type WebKitDocument = Document & {
  webkitFullscreenElement?: Element | null
  webkitExitFullscreen?: () => void
}
type FullscreenPage = HTMLElement & { webkitRequestFullscreen?: () => void }

const doc = document as WebKitDocument
const page = doc.documentElement as FullscreenPage
const current = () => doc.fullscreenElement ?? doc.webkitFullscreenElement

async function leaveFullscreen() {
  if (current() !== page) return
  try {
    if (doc.fullscreenElement === page) await doc.exitFullscreen()
    else doc.webkitExitFullscreen?.()
  } catch { /* The system can already be leaving fullscreen. */ }
}

export function useRecordMode() {
  const [recordMode, setRecordMode] = useState(false)
  const requested = useRef(false)
  const entered = useRef(false)

  useEffect(() => {
    function changed() {
      if (!requested.current) return
      if (current() === page) entered.current = true
      else if (entered.current) {
        // Back or Escape has already restored the browser interface.
        entered.current = requested.current = false
        setRecordMode(false)
      }
    }
    doc.addEventListener('fullscreenchange', changed)
    doc.addEventListener('webkitfullscreenchange', changed)
    return () => {
      doc.removeEventListener('fullscreenchange', changed)
      doc.removeEventListener('webkitfullscreenchange', changed)
      if (requested.current) void leaveFullscreen()
      requested.current = false
    }
  }, [])

  // Must run in the original button activation, before any asynchronous work.
  async function startRecordingView() {
    setRecordMode(true)
    if (current()) return
    requested.current = true
    try {
      if (typeof page.requestFullscreen === 'function' && typeof doc.exitFullscreen === 'function') {
        await page.requestFullscreen({ navigationUI: 'hide' })
      } else if (page.webkitRequestFullscreen && doc.webkitExitFullscreen) {
        page.webkitRequestFullscreen()
      } else {
        requested.current = false
        return
      }
      // Four taps may have arrived while the browser was entering fullscreen.
      if (!requested.current) await leaveFullscreen()
      else entered.current = current() === page
    } catch {
      // Embedded browsers may refuse fullscreen. Keep the clean scene usable.
      requested.current = false
    }
  }

  function stopRecordingView() {
    setRecordMode(false)
    if (requested.current) void leaveFullscreen()
    entered.current = requested.current = false
  }

  return { recordMode, startRecordingView, stopRecordingView }
}
