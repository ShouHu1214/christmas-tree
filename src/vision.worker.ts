import * as tasks from '@mediapipe/tasks-vision'
import { loadModel } from './handModel'

let model: tasks.GestureRecognizer
self.onmessage = async ({data}) => {
  try {
    if (data.source) {
      model = await loadModel(tasks, data.source)
      self.postMessage({ready:true})
      return
    }
    const {landmarks, gestures} = model.recognizeForVideo(data.image, data.time)
    self.postMessage({landmarks, gestures})
  } catch {
    self.postMessage({failed:true})
  }
}
