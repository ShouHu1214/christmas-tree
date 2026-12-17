import { randomSeries } from './layout'
import type { Figure } from './settings'

// The top half stores XYZ in tree units plus sparkle intensity. The second
// half stores RGB. Stable particle indices survive all three quality levels.
export const rows = 192
export const band = 256 * rows * 4
type Ink = (x: number, y: number, z: number, color: number, light: number, glint?: number) => void
type Random = () => number

function star(rand: Random, put: Ink) {
  const n = Math.floor(rand() * 10)
  const a = n * Math.PI / 5, b = a + Math.PI / 5
  const r = n % 2 ? 4.2 : 9.35, s = n % 2 ? 9.35 : 4.2
  const accent = rand()
  const radial = accent < .09 ? .985 + rand()*.015 : Math.sqrt(rand())
  const edge = accent > .96 ? rand()*.025 : rand()
  const x = radial * ((1-edge)*r*Math.sin(a) + edge*s*Math.sin(b))
  const y = radial * ((1-edge)*r*Math.cos(a) + edge*s*Math.cos(b))
  const z = 3.25 * (1-radial) + .2*(rand()-.5)
  const bright = n % 2 === 1
  const shine = .91 + .13*Math.cos(a+1.1) + .15*(1-radial)
  const trim = accent < .09 || accent > .96
  put(x, y-.55, z, trim ? 0xfff3ba : bright ? 0xffdc74 : 0xf69832, trim ? 1.15 : shine, trim ? 1 : .42)
}

function heart(rand: Random, put: Ink) {
  // Span the top and bottom curves at the same x so the lobes fill evenly.
  const x = rand()*2-1
  const c2 = 1 - Math.abs(x)**(2/3)
  const edge = rand()<.065
  const v = edge ? (rand()>.5 ? 1 : -1) * (.985+rand()*.015) : rand()*2-1
  const y = .52*(4-2*c2-8*c2*c2 + v*Math.sqrt(c2)*(19-8*c2))+1.65
  const depth = Math.sqrt((1-v*v)*(1-x*x))
  const z = depth*(3.5-.86*Math.exp(-12*x*x)) + .12*rand()
  const shine = Math.exp(-8*(x+.52)**2-.11*(y-4.6)**2)
  const red = 238 + Math.floor(17*shine)
  const green = 18 + Math.floor(72*shine + 28*depth)
  const blue = 58 + Math.floor(64*shine + 18*depth)
  const color = (red<<16) | (green<<8) | blue
  put(8.4*x, y, z, edge ? 0xff9e8f : color,
    edge ? 1 : .81+.24*depth+.019*y+.13*shine, edge ? 1 : .32)
}

function gift(rand: Random, put: Ink) {
  const part = rand(), u = rand()*2-1, v = rand()*2-1
  let x: number, y: number, z: number, color: number, light: number
  const gold = 0xffcf59
  if (part < .19) {
    // Two curved, folded ribbons running from the centre knot and back.
    const side = rand() > .5 ? 1 : -1
    const a = u * Math.PI
    const along = 1 - Math.cos(a)
    x = side * (.24 + 2.08*along + v*.12*Math.sin(a))
    y = 3.59 + 1.16*along + 1.19*Math.sin(a) + v*.25
    z = v*.86 + .8*Math.sin(a)
    color = Math.cos(a) < -.77 ? 0xffefad : gold
    light = .86 + .32*Math.sin(a+.7) + .12*v
  } else if (part < .22) {
    x = u*.92
    y = 3.49 + v*.76
    z = Math.sqrt(Math.max(0, 1-u*u))*.89
    color = 0xffce5e
    light = 1 + .16*v
  } else {
    const top = part < .36
    const side = part >= .84
    const lid = top || v > .62
    const half = lid ? 6.23 : 5.92
    const depth = lid ? 4.52 : 4.22
    x = side ? half : u*half
    y = top ? 3 : -1.93 + v*4.93
    z = top ? v*depth : side ? u*depth : depth
    const stripe = Math.min(Math.abs(x),Math.abs(z))
    const ribbon = stripe < .96
    color = ribbon ? (stripe > .8 ? 0xffec9d : gold) : lid ? 0xff3546 : 0xea1735
    light = (side ? .7 : top ? 1.18 : .96) + .085*v
    if (!lid && v > .54) light *= .55
    if (ribbon) light += .11*Math.cos(4*stripe)
  }
  // Fixed three-quarter projection keeps the bow legible on a narrow screen.
  const depth = .33*x + .944*z
  put(.944*x - .33*z, .963*y - .27*depth + .55, .27*y + .963*depth - 2.2,
    color, light, color === gold || part < .22 ? .86 : .28)
}

const builders = { STAR: star, HEART: heart, GIFT: gift }
const cached = new Map<Figure, Uint8Array>()
export function figureData(name: Figure) {
  const previous = cached.get(name)
  if (previous) return previous
  const data = new Uint8Array(band*2)
  const rand = randomSeries(1407)
  let i = 0
  const put: Ink = (x,y,z,color,light,glint=.5) => {
    data[i] = Math.round(128 + x*12)
    data[i+1] = Math.round(128 + y*12)
    data[i+2] = Math.round(128 + z*12)
    data[i+3] = glint*255
    const power = light * (.87 + rand()*.29)
    data[i+band] = Math.min(255, (color >> 16)*power)
    data[i+band+1] = Math.min(255, ((color >> 8) & 255)*power)
    data[i+band+2] = Math.min(255, (color & 255)*power)
    data[i+band+3] = 255
  }
  for (; i < band; i += 4) builders[name](rand, put)
  cached.set(name, data)
  return data
}
