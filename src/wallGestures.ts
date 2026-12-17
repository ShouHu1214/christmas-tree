import type { Gesture } from './hand'

export type WallCommand = 'NEXT' | 'PREVIOUS' | 'CLOSE'
type Point = { x: number; y: number }
type Sample = Point & { time: number }

// The front camera is mirrored on screen. Track the palm, not the fingertips,
// so opening and closing fingers alone cannot change the displayed photo.
export function wallTracker() {
  let samples: Sample[] = []
  let fistFrames = 0, fistSince = 0
  let last = 0
  let blockedUntil = 0
  function clear() {
    fistFrames = 0
    samples = []
    last = 0
  }
  function update(points: Point[], pose: Gesture | null, aspect: number, now: number): WallCommand | null {
    if (points.length < 21) { clear(); return null }
    if (now - last > 340) clear()
    last = now
    if (pose === 'Closed_Fist') {
      samples = []
      if (!fistFrames) fistSince = now
      if (++fistFrames >= 4 && now - fistSince >= 330) {
        fistFrames = 0
        return 'CLOSE'
      }
      return null
    }
    fistFrames = 0
    if (now < blockedUntil) return null
    const x = 1 - (points[0].x + points[5].x + points[9].x + points[17].x) / 4
    const y = (points[0].y + points[5].y + points[9].y + points[17].y) / 4
    samples = samples.filter(s => now - s.time <= 550)
    const first = samples[0]
    samples.push({ x, y, time: now })
    if (!first || samples.length < 3) return null
    const dx = x - first.x
    const dy = y - first.y
    if (Math.abs(dx) < .155 || Math.abs(dx * aspect) < Math.abs(dy) * 1.45) return null
    // Reject a single jump when detection switches hands or reacquires a palm.
    const moved = samples.some(s => {
      const fraction = (s.x - first.x) / dx
      return fraction > .12 && fraction < .88
    })
    if (!moved) return null
    samples = []
    blockedUntil = now + 650
    return dx < 0 ? 'NEXT' : 'PREVIOUS'
  }
  return { clear, update }
}
