// Worker startup and its main-thread fallback must never race the network.
// Prepare immutable blobs once and let both recognizers read the same bytes.
type Pack = { ids: string[]; size: number; hash: string; packed: number }
declare const __GESTURE_PACKS__: Record<string, Pack>
const packs: Record<string, Pack> = import.meta.env.PROD ? __GESTURE_PACKS__ : {}
const base = new URL(import.meta.env.BASE_URL, document.baseURI)
const listeners = new Set<(message: string) => void>()
let message = '加载手势组件…'
let pending: ReturnType<typeof prepare> | undefined

function report(value: string) {
  message = value
  for (const listener of listeners) listener(value)
}

async function verified(data: Blob, hash: string) {
  const digest = await crypto.subtle.digest('SHA-256', await data.arrayBuffer())
  return Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2, '0')).join('') === hash
}

// A slow but advancing transfer is healthy. Only time out a silent connection.
async function download(url: string, update: (bytes: number) => void, retry: boolean) {
  const controller = new AbortController()
  let timer = 0
  function reset() {
    clearTimeout(timer)
    timer = window.setTimeout(() => controller.abort(), 18000)
  }
  reset()
  try {
    const response = await fetch(url, {signal:controller.signal, cache:retry ? 'reload' : 'default'})
    if (response.status !== 200) throw Error('Gesture asset unavailable')
    if (!response.body) return await response.blob()
    const reader = response.body.getReader()
    const chunks: BlobPart[] = []
    let bytes = 0
    for (;;) {
      const { value, done } = await reader.read()
      if (done) return new Blob(chunks)
      chunks.push(value)
      bytes += value.byteLength
      update(bytes)
      reset()
    }
  } finally { clearTimeout(timer) }
}

async function getFile(url: string, hash: string | undefined, cache: Cache | undefined,
  update: (bytes: number) => void) {
  const hit = await cache?.match(url).then(r => r?.blob()).catch(() => undefined)
  if (hit) {
    if (!hash || await verified(hit, hash)) {
      update(hit.size)
      return hit
    }
    await cache?.delete(url).catch(() => {})
  }
  for (let attempt = 0; ; attempt++) {
    try {
      const data = await download(url, update, attempt > 0)
      if (!data.size || (hash && !await verified(data, hash))) throw Error('Incomplete gesture data')
      if (cache) await cache.put(url, new Response(data)).catch(() => {})
      update(data.size)
      return data
    } catch (error) {
      if (attempt >= 2 || !navigator.onLine) throw error
      report('网络较慢，正在重试…')
      await new Promise(resolve => setTimeout(resolve, 500 * (attempt + 1)))
    }
  }
}

// Let the other in-flight request finish saving its part before starting a
// fallback or retry. Otherwise two attempts could download the same part.
async function pair(a: Promise<Blob>, b: Promise<Blob>) {
  const results = await Promise.allSettled([a,b])
  return results.map(result => {
    if (result.status === 'rejected') throw result.reason
    return result.value
  })
}

async function prepare() {
  report('加载手势组件…')
  const tasks = await import('@mediapipe/tasks-vision')
  const source = new URL('vision/', base).href
  const vision = await tasks.FilesetResolver.forVisionTasks(source.slice(0,-1))
  const engine = vision.wasmBinaryPath.slice(source.length)
  const model = 'gesture_recognizer.task'
  let cache: Cache | undefined
  try { cache = await caches.open('noel-hands:' + base.href) }
  catch { /* A private WebView can still use the in-memory blobs. */ }

  const compressed = typeof DecompressionStream !== 'undefined' && typeof Blob.prototype.stream === 'function'
  const total = [engine, model].reduce((sum, name) => sum + ((compressed ? packs[name]?.packed : packs[name]?.size) ?? 0), 0)
  const received = new Map<string,number>()
  const progress = (key: string) => (bytes: number) => {
    received.set(key, Math.max(received.get(key) ?? 0, bytes))
    const loaded = Array.from(received.values()).reduce((a,b) => a+b, 0)
    if (total) report('加载手势 ' + Math.min(99, Math.floor(loaded * 100 / total)) + '%')
  }
  async function read(name: string) {
    const pack = packs[name]
    const url = source + name
    if (!pack || !compressed) return getFile(url, pack?.hash, cache, progress(name))
    // Reuse a complete file from the previous offline release when available.
    if (cache) {
      const raw = await caches.match(url).then(r => r?.blob()).catch(() => undefined)
      if (raw) {
        if (raw.size === pack.size && await verified(raw, pack.hash)) {
          progress(name)(pack.packed)
          return raw
        }
      }
    }
    const parts: Blob[] = []
    let next = 0
    let failed = false
    async function fetchParts() {
      while (!failed && next < pack.ids.length) {
        const index = next++, id = pack.ids[index]
        const path = new URL('hand/' + id + '.bin', base).href
        try { parts[index] = await getFile(path, id, cache, progress(id)) }
        catch { failed = true }
      }
    }
    // Limit parallelism to two requests per file, including background warming.
    await Promise.all([fetchParts(), fetchParts()])
    if (!failed) {
      try {
        const stream = new Blob(parts).stream().pipeThrough(new DecompressionStream('gzip'))
        const data = await new Response(stream).blob()
        if (data.size === pack.size) return data
      } catch { /* Some WebViews expose the API but cannot inflate gzip. */ }
    }
    if (!navigator.onLine) throw Error('Offline')
    report('切换兼容下载…')
    for (const id of pack.ids) received.delete(id)
    return getFile(url, pack.hash, cache, bytes => progress(name)(bytes * pack.packed / pack.size))
  }
  report('加载手势 0%')
  const [wasm, task] = await pair(read(engine), read(model))
  return { tasks, files: { loader: vision.wasmLoaderPath, wasm, task } }
}

export function gestureAssets(status?: (value: string) => void, signal?: AbortSignal) {
  if (!pending) pending = prepare().catch(error => { pending = undefined; throw error })
  if (!status) return pending
  status(message)
  listeners.add(status)
  const unsubscribe = () => { listeners.delete(status) }
  signal?.addEventListener('abort', unsubscribe, {once:true})
  return pending.finally(() => {
    unsubscribe()
    signal?.removeEventListener('abort', unsubscribe)
  })
}
