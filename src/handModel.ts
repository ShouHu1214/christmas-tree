import type { GestureRecognizerResult } from '@mediapipe/tasks-vision'

export type Tasks = typeof import('@mediapipe/tasks-vision')
export type HandFiles = { loader: string; wasm: Blob; task: Blob }
export type HandResult = Pick<GestureRecognizerResult, 'landmarks' | 'gestures'>
export type Detector = {
  detect: (image: ImageData | HTMLVideoElement, time: number) => Promise<HandResult>
  close: () => void
}

export async function loadModel(tasks: Tasks, files: HandFiles) {
  const modelAssetBuffer = new Uint8Array(await files.task.arrayBuffer())
  const wasmBinaryPath = URL.createObjectURL(files.wasm.slice(0, files.wasm.size, 'application/wasm'))
  const vision = {wasmLoaderPath: files.loader, wasmBinaryPath}
  const load = (delegate: 'CPU' | 'GPU') => tasks.GestureRecognizer.createFromOptions(vision, {
    baseOptions: {modelAssetBuffer, delegate},
    runningMode: 'VIDEO', numHands: 1,
    minHandDetectionConfidence: .33, minHandPresenceConfidence: .38, minTrackingConfidence: .4
  })
  try {
    try { return await load('CPU') }
    catch { return await load('GPU') }
  } finally { URL.revokeObjectURL(wasmBinaryPath) }
}
