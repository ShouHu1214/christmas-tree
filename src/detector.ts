import { loadModel, type Detector, type HandFiles, type HandResult, type Tasks } from './handModel'

// Only one frame can be outstanding. Transferring its buffer avoids a pixel copy.
function threaded(files: HandFiles, signal: AbortSignal) {
  const worker = new Worker(new URL('./vision.worker.ts', import.meta.url))
  let cancel: (() => void) | undefined
  function close() {
    signal.removeEventListener('abort', close)
    cancel?.()
    worker.terminate()
  }
  signal.addEventListener('abort', close)
  function send(image?: ImageData, time?: number) {
    return new Promise<HandResult>((resolve, reject) => {
      const timer = setTimeout(() => finish(), image ? 2200 : 12000)
      function finish(result?: HandResult) {
        cancel = undefined
        clearTimeout(timer)
        if (result) resolve(result)
        else reject(new Error('Worker unavailable'))
      }
      cancel = () => finish()
      worker.onerror = worker.onmessageerror = () => finish()
      worker.onmessage = ({ data }) => finish(data.failed ? undefined : data)
      if (image) worker.postMessage({image, time}, [image.data.buffer])
      else worker.postMessage({files})
    })
  }
  return {ready: send(), send, close}
}

// Older WebViews and Safari may lack WebGL in workers. Keep the original
// local recognition path for them and for devices requiring video input.
export async function makeDetector(tasks: Tasks, files: HandFiles, signal: AbortSignal, status: (s: string) => void): Promise<Detector> {
  let worker: ReturnType<typeof threaded> | undefined
  let local: Awaited<ReturnType<typeof loadModel>> | undefined
  function close() {
    worker?.close()
    worker = undefined
    local?.close()
    local = undefined
  }
  if (import.meta.env.PROD && typeof OffscreenCanvas !== 'undefined' && !signal.aborted) {
    try {
      worker = threaded(files,signal)
      await worker.ready
    } catch { close() }
  }
  async function fallback() {
    if (signal.aborted) throw Error('Cancelled')
    if (!local) {
      status('启动兼容模式…')
      local = await loadModel(tasks, files)
    }
    if (signal.aborted) { close(); throw Error('Cancelled') }
    return local
  }
  if (!worker) await fallback()
  return {
    async detect(image, time) {
      if (worker && image instanceof ImageData) {
        try { return await worker.send(image, time) }
        catch {
          // The transferred image is detached. Skip it; sample the next
          // camera frame once the main-thread recognizer is ready.
          close()
          await fallback()
          return {landmarks:[], gestures:[]}
        }
      }
      if (worker) close()
      return (await fallback()).recognizeForVideo(image,time)
    },
    close
  }
}
