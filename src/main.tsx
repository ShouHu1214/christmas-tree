import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { gestureAssets } from './handAssets'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  const warm = async () => {
    const registration = await navigator.serviceWorker.ready
    registration.active?.postMessage('warm-parts')
    // Reuse the same pending download when the camera is opened during warmup.
    void gestureAssets().catch(() => {})
  }
  if (navigator.serviceWorker.controller) {
    navigator.serviceWorker.addEventListener('controllerchange', warm)
  }
  navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js', { updateViaCache: 'none' })
    .then(warm).catch(() => console.warn('离线缓存不可用，仍可在线访问'))
  window.addEventListener('online', warm)
}
