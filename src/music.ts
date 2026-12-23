import { useCallback, useEffect, useRef, useState } from 'react'
import { preference } from './settings'
import waltz from './snow-waltz.mp3'

type Track = { name: string; blob: Blob }

// One replaceable track. A failed write leaves the previous song and the photo DB intact.
function musicStore(change?: Track | null) {
  return new Promise<Track | undefined>((resolve, reject) => {
    const open = indexedDB.open('noel-music', 1)
    open.onupgradeneeded = () => open.result.createObjectStore('tracks')
    open.onblocked = open.onerror = () => reject()
    open.onsuccess = () => {
      const db = open.result
      try {
        const tx = db.transaction('tracks', change === undefined ? 'readonly' : 'readwrite')
        const store = tx.objectStore('tracks')
        const read = change === undefined ? store.get('custom') : null
        if (change === null) store.delete('custom')
        else if (change) store.put(change, 'custom')
        tx.oncomplete = () => resolve(read?.result)
        tx.onabort = () => reject()
      } catch { reject() }
      finally { db.close() }
    }
  })
}

// Test the browser's decoder without reading the full file into JS memory.
function checkAudio(file: File) {
  return new Promise<void>((resolve, reject) => {
    if (!file.size || file.type.startsWith('video/')) return reject()
    const sample = new Audio()
    const url = URL.createObjectURL(file)
    const timeout = window.setTimeout(() => finish(false), 12000)
    function finish(ok: boolean) {
      clearTimeout(timeout)
      sample.oncanplay = sample.onerror = null
      sample.removeAttribute('src')
      sample.load()
      URL.revokeObjectURL(url)
      if (ok) resolve()
      else reject()
    }
    sample.oncanplay = () => finish(true)
    sample.onerror = () => finish(false)
    sample.preload = 'auto'
    sample.src = url
  })
}

function release(player: HTMLAudioElement) {
  player.pause()
  if (player.src.startsWith('blob:')) URL.revokeObjectURL(player.src)
  player.removeAttribute('src')
  player.load()
}

export function useMusic(active: boolean, notify: (text: string) => void) {
  const [{ player, adjustable }] = useState(() => {
    const audio = new Audio()
    audio.preload = 'none'
    audio.loop = true
    const saved = Number(preference('volume', '0.45'))
    // Some mobile browsers reserve volume control for the device buttons.
    let adjustable = false
    try {
      audio.volume = .45
      adjustable = Math.abs(audio.volume - .45) < .01
      if (adjustable && saved >= 0 && saved <= 1) audio.volume = saved
    } catch { adjustable = false }
    return { player: audio, adjustable }
  })
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(true)
  const [playing, setPlaying] = useState(false)
  const resume = useRef(false)

  const play = useCallback(() => {
    // Keep play() on the original tap. No autoplay on first load or refresh.
    if (!player.src) player.src = waltz
    else if (player.error) player.load()
    void player.play().catch(error => {
      if (error.name === 'AbortError') return
      notify(error.name === 'NotAllowedError' ? '请点音符按钮播放音乐' : '音乐播放失败，请重试或更换音频')
    })
  }, [player, notify])

  useEffect(() => {
    let cancelled = false
    const sync = () => setPlaying(!player.paused && !player.error)
    player.onplay = player.onpause = player.onerror = sync
    musicStore().then(track => {
      if (cancelled || !track) return
      player.src = URL.createObjectURL(track.blob)
      setName(track.name)
    }).catch(() => { /* The built-in track works without local storage. */ })
      .finally(() => { if (!cancelled) setBusy(false) })
    return () => {
      cancelled = true
      player.onplay = player.onpause = player.onerror = null
      release(player)
    }
  }, [player])

  useEffect(() => {
    if (!active) {
      resume.current = !player.paused
      player.pause()
    } else if (resume.current) {
      resume.current = false
      play()
    }
  }, [active, player, play])

  async function change(file: File | null) {
    if (busy || (!file && !confirm('移除本机导入的音乐，恢复内置曲目？'))) return
    setBusy(true)
    try {
      if (file) await checkAudio(file)
      let saved = true
      try { await musicStore(file ? { name: file.name, blob: file } : null) }
      catch { saved = false }
      const keepPlaying = !player.paused
      release(player)
      if (file) player.src = URL.createObjectURL(file)
      setName(file?.name ?? '')
      if (keepPlaying) play()
      if (!saved) notify(file ? '浏览器无法保存音乐，本次导入仅在当前页面有效' : '已切回内置音乐，浏览器无法保存这次更改')
    } catch { notify('无法读取音频，请选择可播放的 MP3、M4A 或 WAV 文件') }
    finally { setBusy(false) }
  }

  function volume(value: number) {
    player.volume = value
    try { localStorage.setItem('noel:volume', String(value)) }
    catch { /* Volume still applies for this visit. */ }
  }

  return { name, busy, playing, change, volume, adjustable, level: player.volume,
    toggle: () => player.paused ? play() : player.pause() }
}
