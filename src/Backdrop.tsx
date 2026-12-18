import { useLayoutEffect, useRef } from 'react'
import { randomSeries } from './layout'
import type { Background } from './settings'

type Brush = CanvasRenderingContext2D

function wash(ctx: Brush, w: number, h: number, stops: [number, string][]) {
  const gradient = ctx.createLinearGradient(0, 0, 0, h)
  for (const [offset, color] of stops) gradient.addColorStop(offset, color)
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, w, h)
}

// Draw the forest in receding layers. Branches get broader further down each pine.
function forest(ctx: Brush, w: number, h: number) {
  const rand = randomSeries(83)
  wash(ctx, w, h, [[0,'#051021'], [.29,'#132949'], [.54,'#315780'], [.73,'#92b9d4'], [1,'#152b4b']])
  const unit = Math.min(w * .92, h)
  for (const [i, color] of ['#587d9d','#345476','#1a3555','#0b1e39'].entries()) {
    ctx.fillStyle = color
    ctx.beginPath()
    const step = Math.max(3, unit * .006 + i * 1.4)
    const ground = (x: number) => h * (.7 + i * .062 - .085 * Math.abs(x / w * 2 - 1)
      + .028 * Math.sin(x / w * 8 + i * 1.35))
    ctx.moveTo(0, h)
    for (let x = 0; x < w; x += step) ctx.lineTo(x, ground(x))
    ctx.lineTo(w, ground(w))
    ctx.lineTo(w, h)
    ctx.closePath()
    for (let x = 0; x < w + step; x += step) {
      const edge = Math.abs(x / w * 2 - 1)
      const height = unit * (.045 + i * .032) * (.3 + rand() * .86) * (.6 + edge ** 3 * 1.8)
      if (rand() > .92 - i * .19) continue
      const tip = ground(x) - height + 2
      ctx.moveTo(x, tip)
      for (let j = 1; j <= 12; j++) {
        const length = height * j / 12
        const reach = length * (.13 + rand() * .1)
        ctx.lineTo(x + reach, tip + length)
        ctx.lineTo(x + reach * .36, tip + length * .94)
      }
      ctx.lineTo(x, tip + height)
      for (let j = 12; j > 0; j--) {
        const length = height * j / 12
        const reach = length * (.13 + rand() * .1)
        ctx.lineTo(x - reach, tip + length)
        ctx.lineTo(x - reach * .36, tip + length * .8)
      }
      ctx.closePath()
    }
    ctx.fill()
    wash(ctx, w, h, [[.56,'#afdfff00'], [.77,'#a0d8ff30'], [1,'#09223c00']])
  }
  wash(ctx, w, h, [[.35,'#05142900'], [.8,'#0b1a3580'], [1,'#030e21']])
}

function mountains(ctx: Brush, w: number, h: number) {
  const rand = randomSeries(48)
  wash(ctx, w, h, [[0,'#020c1a'], [.26,'#071c34'], [.5,'#0a3449'], [.68,'#185566'], [.86,'#08242f'], [1,'#02151f']])
  for (const [i, color] of ['#1c4559','#0d3041','#071f31','#051522'].entries()) {
    ctx.beginPath()
    ctx.moveTo(0, h)
    const offset = i * 4.3
    const aspect = Math.min(1, w / h)
    for (let x = 0; x <= w + 1; x++) {
      const u = x / w
      const ridge = Math.abs(Math.sin(8 * u + offset)) * .047 +
        Math.abs(Math.sin(25 * u - offset)) * .015 + Math.sin(u * 87 + offset) * .005
      const top = .662 + .061 * i + .099 * Math.sin(u * Math.PI) + ridge * aspect
      ctx.lineTo(x, top * h + rand() * 2)
    }
    ctx.lineTo(w, h)
    ctx.fillStyle = color
    ctx.fill()
  }
}

// Low-resolution fractal clouds, with fine, full-resolution stardust on top.
function galaxy(ctx: Brush, w: number, h: number) {
  const rand = randomSeries(317)
  const noise = Float32Array.from({length: 128 * 128}, rand)
  const at = (x: number, y: number) => noise[(x & 127) + (y & 127) * 128]
  function sample(x: number, y: number) {
    const a = Math.floor(x), b = Math.floor(y)
    const dx = x - a, dy = y - b
    return (at(a,b) * (1 - dx) + at(a+1,b) * dx) * (1 - dy)
      + (at(a,b+1) * (1 - dx) + at(a+1,b+1) * dx) * dy
  }
  const field = document.createElement('canvas')
  const scale = Math.min(1, 480 / Math.max(w,h), Math.sqrt(120000 / (w*h)))
  const width = field.width = Math.ceil(w * scale)
  const height = field.height = Math.ceil(h * scale)
  const brush = field.getContext('2d')!
  const pixels = brush.createImageData(width, height)
  const band = (u: number) => .74 - .51 * u + Math.sin(6 * u) * .038
  const weights = [1, 2, 4, 8, 16, 32].map(f => 1 / f ** .65)
  for (let y = 0; y < height; y++) {
    const v = y / height
    for (let x = 0; x < width; x++) {
      const u = x / width
      let n = 0
      for (let k = 0; k < weights.length; k++) {
        const f = (1 << k) / 36
        n += (sample(x*f, y*f) - .5) * weights[k]
      }
      const d = v - band(u) + n * .14
      const haze = Math.max(0, 1 - Math.abs(d) * 3.1) * (.58 + n * .55)
      const glow = Math.max(0, 1 - Math.abs(d) * 11) * (.45 - n * .65)
      const rose = .5 + .5 * Math.sin(8 * u + 6 * n)
      const j = (y * width + x) * 4
      pixels.data[j] = 7 + haze * (29 + rose * 43) + glow * 64
      pixels.data[j+1] = 9 + haze * 31 + glow * 40
      pixels.data[j+2] = 31 + haze * 96 + glow * 32
      pixels.data[j+3] = 255
    }
  }
  brush.putImageData(pixels, 0, 0)
  ctx.drawImage(field, 0, 0, w, h)
  for (let i = 0; i < Math.min(4800, w * h / 95); i++) {
    const u = rand()
    const v = i % 3 === 0 ? rand() : band(u) + (rand() + rand() + rand() - 1.5) * .18
    const size = .32 + rand() ** 5 * 1.12
    ctx.fillStyle = i % 4 ? '#cddaff' : '#ffd6ac'
    ctx.globalAlpha = .12 + .62 * rand()
    ctx.fillRect(w*u, h*v, size, size)
  }
  ctx.globalAlpha = 1
  wash(ctx, w, h, [[0,'#060819bb'], [.17,'#06081966'], [.32,'#07092300'], [.7,'#06062400'], [1,'#050718dd']])
}

const paint = { aurora: mountains, snow: forest, stars: galaxy }

export function Backdrop({background}: {background: Background}) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d', {alpha:false})
    if (!ctx) return
    const draw = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight
      if (!w || !h) return
      const scale = Math.min(devicePixelRatio || 1, 1.75, Math.sqrt(1400000 / (w*h)))
      canvas.width = Math.round(w * scale)
      canvas.height = Math.round(h * scale)
      ctx.scale(canvas.width / w, canvas.height / h)
      paint[background](ctx, w, h)
    }
    // Only the animated foreground needs frame-by-frame updates.
    const resize = new ResizeObserver(draw)
    resize.observe(canvas)
    return () => resize.disconnect()
  }, [background])
  return <canvas aria-hidden="true" className="backdrop" ref={ref}/>
}
