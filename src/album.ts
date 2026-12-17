import { useEffect, useState } from 'react'
import type { Photo } from './settings'

declare const __DEFAULT_PHOTOS__: string[]
export const defaults = __DEFAULT_PHOTOS__.map(file => import.meta.env.BASE_URL + 'photos/' + file)

function openAlbum() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('noel-photos', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('photos', { keyPath: 'id' })
    request.onsuccess = () => resolve(request.result)
    request.onerror = request.onblocked = () => reject(request.error)
  })
}

async function storePhotos(action?: Photo | string) {
  const db = await openAlbum()
  try {
    return await new Promise<Photo[]>((resolve, reject) => {
      const tx = db.transaction('photos', action === undefined ? 'readonly' : 'readwrite')
      const store = tx.objectStore('photos')
      if (action === 'clear') store.clear()
      else if (typeof action === 'string') store.delete(action)
      else if (action) store.put(action)
      const result = store.getAll()
      tx.oncomplete = () => resolve(result.result)
      tx.onabort = () => reject(tx.error)
    })
  } finally { db.close() }
}

export async function decode(source: string | Blob) {
  const image = new Image()
  const url = typeof source === 'string' ? source : URL.createObjectURL(source)
  try {
    image.src = url
    await image.decode()
    return image
  } finally { if (typeof source !== 'string') URL.revokeObjectURL(url) }
}

async function compress(file: File) {
  // Native image decoding applies EXIF orientation before drawing on iOS 16+ and Chrome.
  if (file.type === 'image/svg+xml' || /\.svgz?$/i.test(file.name)) throw Error()
  const image = await decode(file)
  const canvas = document.createElement('canvas')
  const k = Math.min(1, 1200 / Math.max(image.naturalWidth, image.naturalHeight))
  canvas.width = Math.max(1, Math.round(image.naturalWidth * k))
  canvas.height = Math.max(1, Math.round(image.naturalHeight * k))
  const context = canvas.getContext('2d')
  if (!context) throw Error()
  context.fillStyle = '#fff'
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.drawImage(image, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob(
    value => value ? resolve(value) : reject(Error()), 'image/jpeg', .86))
  canvas.width = canvas.height = 1
  return blob
}

export function useAlbum(notify: (message: string) => void) {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [busy, setBusy] = useState('正在读取…')
  const [local, setLocal] = useState(true)
  useEffect(() => {
    let cancelled = false
    storePhotos().then(items => { if (!cancelled) setPhotos(items) })
      .catch(() => { if (!cancelled) setLocal(false) })
      .finally(() => { if (!cancelled) setBusy('') })
    return () => { cancelled = true }
  }, [])

  async function change(action: Photo | string) {
    if (local) setPhotos(await storePhotos(action))
    else setPhotos(prev => typeof action !== 'string' ? [...prev, action] :
      action === 'clear' ? [] : prev.filter(p => p.id !== action))
  }
  async function add(files: File[]) {
    let failed = 0
    let saved = 0
    try {
      for (const [i, file] of files.entries()) {
        setBusy('正在处理 ' + (i + 1) + ' / ' + files.length)
        let blob: Blob
        try { blob = await compress(file) }
        catch { failed++; continue }
        await change({ id: Date.now() + '-' + i + '-' + Math.random(), blob })
        saved++
      }
      notify(failed ? '已添加 ' + saved + ' 张，' + failed + ' 张无法解码。HEIC 等格式请先转成 JPG 或 PNG。' : '已添加 ' + saved + ' 张照片')
    } catch { notify('已添加 ' + saved + ' 张，存储空间不足或不可用，请清理后重试。') }
    finally { setBusy('') }
  }
  async function remove(id: string) {
    if (id === 'clear' && !confirm('清空本机的自定义照片并恢复默认挂饰？此操作无法撤销。')) return
    setBusy('正在更新…')
    try { await change(id) }
    catch { notify('更新失败，请检查浏览器的存储权限') }
    finally { setBusy('') }
  }
  return { photos, busy, local, add, remove }
}
