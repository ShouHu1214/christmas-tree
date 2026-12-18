import type { MutableRefObject } from 'react'

export const levels = {
  low:    { name: '流畅', foliage: 12000, needle: .205, atlas: 1280,  lights: 180, elements: 45,  ornaments: 36,  dpr: 1,    bloom: false },
  medium: { name: '均衡', foliage: 24000, needle: .133, atlas: 1792, lights: 300, elements: 100, ornaments: 80,  dpr: 1.4,  bloom: false },
  high:   { name: '高清', foliage: 48000, needle: .087, atlas: 3072, lights: 400, elements: 200, ornaments: 300, dpr: 2,    bloom: true },
}
export const backgrounds = [['aurora', '极光'], ['snow', '雪花'], ['stars', '星空']] as const
export type Background = typeof backgrounds[number][0]

export type Level = keyof typeof levels
export type Quality = typeof levels[Level]
export type Figure = 'STAR' | 'HEART' | 'GIFT'
export type TreeState = 'FORMED' | 'CHAOS' | Figure | { shape: string }
export type Photo = { id: string; blob: Blob }
export type Motion = MutableRefObject<{ x: number; y: number }>
export interface SceneProps {
  sceneState: TreeState
  motion: Motion
  active: boolean
  meter: React.RefObject<HTMLOutputElement>
  automatic: boolean
  reset: number
  quality: Quality
  photos: Photo[]
  dense: boolean
  onSlow: () => void
  onReady: () => void
  notify: (message: string) => void
}

export function recommended(): Level {
  const ram = (navigator as Navigator & {deviceMemory?: number}).deviceMemory
  if ((ram && ram <= 3) || navigator.hardwareConcurrency <= 4) return 'low'
  return matchMedia('(pointer: coarse), (max-width: 850px)').matches || (ram && ram <= 6) ? 'medium' : 'high'
}

export function preference(key: string, fallback: string) {
  try { return localStorage.getItem('noel:' + key) ?? fallback }
  catch { return fallback }
}
