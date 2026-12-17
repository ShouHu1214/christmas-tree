import type { GestureRecognizerResult } from '@mediapipe/tasks-vision'

export type Tasks = typeof import('@mediapipe/tasks-vision')
export type HandResult = Pick<GestureRecognizerResult, 'landmarks' | 'gestures'>
export type Detector = {
  detect: (image: ImageData | HTMLVideoElement, time: number) => Promise<HandResult>
  close: () => void
}

export async function loadModel(tasks: Tasks, source: string) {
  const vision = await tasks.FilesetResolver.forVisionTasks(source.slice(0,-1))
  const load = (delegate: 'CPU' | 'GPU') => tasks.GestureRecognizer.createFromOptions(vision, {
    baseOptions: {modelAssetPath: source + 'gesture_recognizer.task', delegate},
    runningMode: 'VIDEO', numHands: 1,
    minHandDetectionConfidence: .33, minHandPresenceConfidence: .38, minTrackingConfidence: .4
  })
  try { return await load('CPU') }
  catch { return load('GPU') }
}
