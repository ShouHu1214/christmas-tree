// Keep the same lights and branches as resolution changes. No per-frame noise.
export function randomSeries(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
export const TAU = Math.PI * 2
export const height = 22
export const radius = 9
