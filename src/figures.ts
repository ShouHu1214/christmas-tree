import { randomSeries } from './layout'
import type { Figure } from './settings'

// XYZ + surface accents, then surface normal + ribbon mask. The spare texels after the last
// needle contain destinations for the tree's own garland, photos and gifts.
export const rows = 192
export const band = 256 * rows * 4
export const garlandStart = 48000
export const garlandSize = 800
export const photoStart = garlandStart + garlandSize
export const giftStart = photoStart + 300
type Ink = (x: number, y: number, z: number, normal: Point, glint: number, ribbon?: boolean) => void
type Random = () => number

function star(rand: Random, put: Ink) {
  const n = Math.floor(rand() * 10)
  const a = n * Math.PI / 5, b = a + Math.PI / 5
  const r = n % 2 ? 4.2 : 9.35, s = n % 2 ? 9.35 : 4.2
  const ax = r*Math.sin(a), ay = r*Math.cos(a)
  const bx = s*Math.sin(b), by = s*Math.cos(b)
  const rim = rand()<.09
  const radial = rim ? 1 : Math.sqrt(rand()), edge = rand()
  const x = radial * ((1-edge)*ax + edge*bx)
  const y = radial * ((1-edge)*ay + edge*by)
  const side = rand()<.5 ? 1 : -1
  const z = rim ? rand()-.5 : side*(.47+4*(1-radial))+.36*(rand()-.5)
  const k = 4/(ax*by-bx*ay)
  put(x,y-.55,z,[k*(by-ay),k*(ax-bx),side],rim ? 1 : .42)
}

function heart(rand: Random, put: Ink) {
  // Span the top and bottom curves at the same x so the lobes fill evenly.
  const x = rand()*2-1
  const c2 = 1 - Math.abs(x)**(2/3)
  const a = rand()*Math.PI*2, v = Math.cos(a)
  const y = .52*(4-2*c2-8*c2*c2 + v*Math.sqrt(c2)*(19-8*c2))+1.65
  const waist = Math.sqrt(1-x*x), depth = Math.sin(a)*waist
  const z = depth*(4.74-1.31*Math.exp(-14*x*x)) + .35*(rand()-.5)
  put(8.4*x,y,z,[x-.38*Math.sign(x)*Math.exp(-9*x*x),v*waist,depth],.32)
}

function gift(rand: Random, put: Ink) {
  const part = rand(), u = rand()*2-1, v = rand()*2-1
  const side = rand() > .5 ? 1 : -1
  if (part < .14) {
    const a = u * Math.PI, along = 1 - Math.cos(a)
    const x = side * (.24 + 2.08*along + .12*v*Math.sin(a))
    const y = 3.59 + 1.16*along + 1.19*Math.sin(a) + (rand()-.5)*.42
    put(...parcel(x,y,v*1.16+.8*Math.sin(a)),[-side*Math.cos(a),Math.sin(a),v],.86,true)
  } else if (part < .16) {
    put(...parcel(u*.92,3.49+v*.76,side*Math.sqrt(1-u*u)),[u,v,side],.85,true)
  } else {
    const horizontal = part < .38, lateral = part >= .74
    const y = horizontal ? (side > 0 ? 3 : -6.86) : -1.93 + v*4.93
    const lid = y > 1.12
    const half = lid ? 6.23 : 5.92, depth = lid ? 4.52 : 4.22
    const x = lateral ? side*half : u*half
    const z = horizontal ? v*depth : lateral ? u*depth : side*depth
    const normal: Point = horizontal ? [0,side,0] : lateral ? [side,0,0] : [0,0,side]
    const ribbon = Math.min(Math.abs(x), Math.abs(z)) < .9
    const jitter = (rand()-.5)*.42 + (ribbon ? .15 : 0)
    const p = parcel(x+normal[0]*jitter, y+normal[1]*jitter, z+normal[2]*jitter)
    put(...p, parcelDirection(...normal), ribbon ? .85 : .28, ribbon)
  }
}

type Point = [number, number, number]
function parcelDirection(x: number, y: number, z: number): Point {
  const depth = .33*x + .944*z
  return [.944*x - .33*z, .963*y - .27*depth, .27*y + .963*depth]
}
function parcel(x: number, y: number, z: number): Point {
  return parcelDirection(x, y+.56, z*1.12)
}

// Re-thread the existing golden garland along the outline, including the bow.
function outline(name: Figure) {
  const lines: Point[][] = []
  if (name === 'STAR') {
    for (const sign of [-1,1]) {
      const rim: Point[] = Array.from({length:11}, (_, n) => {
        const angle = n*Math.PI/5, r = n%2 ? 4.2 : 9.35
        return [r*Math.sin(angle),r*Math.cos(angle)-.55,sign*.58]
      })
      lines.push(rim)
      for (let i=0; i<10; i+=2) lines.push([[0,-.55,sign*4.63],rim[i]])
    }
  } else if (name === 'HEART') {
    lines.push(Array.from({length:161}, (_, n) => {
      const a = n*Math.PI/80, c = Math.cos(a)
      return [8.4*Math.sin(a)**3,.52*(4-2*c*c-8*c**4+c*(19-8*c*c))+1.65,.19]
    }))
    for (const sign of [-1,1]) {
      lines.push(Array.from({length:121}, (_, n) => {
        const x = n/60-1, c2 = 1-Math.abs(x)**(2/3)
        const center = .52*(4-2*c2-8*c2*c2)+1.65
        const half = .52*Math.sqrt(c2)*(19-8*c2)
        const v = Math.max(-1, Math.min(1, (-1.1+4.8*x*x+1.35*x*(1-x*x)-center)/Math.max(.01, half)))
        const z = Math.sqrt((1-v*v)*(1-x*x))*(4.74-1.31*Math.exp(-14*x*x))
        return [8.4*x,center+v*half,sign*(.14+z)]
      }))
    }
  } else {
    const p = parcel
    for (const y of [-6.9,1.12,3.07]) {
      const x = y < 0 ? 6 : 6.3, z = y < 0 ? 4.3 : 4.6
      lines.push([p(-x,y,z),p(x,y,z),p(x,y,-z),p(-x,y,-z),p(-x,y,z)])
    }
    for (const sign of [-1,1]) {
      const s = .91*sign
      for (const z of [-1,1]) {
        lines.push([p(6*sign,-6.9,4.31*z),p(6*sign,1.2,4.31*z),p(6.3*sign,3.07,4.61*z)])
        lines.push([p(s,-6.9,4.51*z),p(s,1.2,4.7*z),p(s,3.17,4.7*z)])
      }
      lines.push([p(s,3.17,4.7),p(s,3.17,-4.7)])
      lines.push(Array.from({length:61}, (_, n) => {
        const a = n*Math.PI/30, u = 1-Math.cos(a)
        return p(sign*(.24+2.08*u),3.59+1.16*u+1.19*Math.sin(a),.8*Math.sin(a)+.72)
      }))
    }
  }
  const edges = lines.flatMap(line => line.slice(1).map((b,i) => {
    const a = line[i]
    return { a, b, length: Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]) }
  }))
  const step = edges.reduce((total, edge) => total+edge.length,0)/garlandSize
  let j = 0, offset = 0
  return Array.from({ length: garlandSize }, (_,i) => {
    while (offset + edges[j].length <= i*step) offset += edges[j++].length
    const {a,b,length} = edges[j]
    const t = (i*step-offset)/length
    return a.map((v,k) => v+(b[k]-v)*t) as Point
  })
}

// Project a point onto one of the two sloping faces of a star arm.
// The same surface is used for all five arms, on both sides.
function starPin(arm: number, along: number, across: number, side = 1): Point {
  const a = arm * Math.PI * .4
  const valleyAngle = Math.PI / 5
  const valleyWeight = Math.abs(across) / (4.2 * Math.sin(valleyAngle))
  const tipWeight = (along - valleyWeight * 4.2 * Math.cos(valleyAngle)) / 9.35
  return [
    along*Math.sin(a) + across*Math.cos(a),
    along*Math.cos(a) - across*Math.sin(a) - .55,
    side*(1.08 + 4*(1 - tipWeight - valleyWeight)),
  ]
}

function heartPin(x: number, y: number, side = 1): Point {
  const u = x / 8.4, c2 = 1 - Math.abs(u)**(2/3)
  const center = .52*(4-2*c2-8*c2*c2)+1.65
  const half = .52*Math.sqrt(c2)*(19-8*c2)
  const v = (y-center)/half
  const z = Math.sqrt(Math.max(0,(1-u*u)*(1-v*v)))*(4.74-1.31*Math.exp(-14*u*u))
  return [x,y,side*(z+.66)]
}

// The first twelve pins are shared by both layouts. The last four fill
// gaps on opposite faces. A photo takes over its star's exact position.
const anchors: Record<Figure, { pins: Point[] & { length: 16 }; gifts: Point[] }> = {
  STAR: {
    pins: [
      [0,.45,4.7], starPin(4,3.6,.82), starPin(1,4.66,-.82),
      starPin(3,4.3,.68,-1), starPin(1,2.59,1.05), starPin(4,5.32,-.56,-1),
      starPin(0,5.32,-.65,-1), starPin(2,4.23,.82), starPin(3,4.14,-.86),
      starPin(2,4.63,-.76,-1), [.32,-2.85,3.04], starPin(0,5.53,.46),
      starPin(4,2.63,-1.02), starPin(1,3.5,.74,-1), [-1.83,1.32,-3.48], starPin(0,2.82,1.06),
    ],
    gifts: [[-1.1,2.8,3.2],[5.4,1.2,-2.18],[-4,-5.6,1.82],[1.25,2.52,-3.5],[-5.5,1.25,2.28],[0,-2.4,-3.3],[4,-5.6,1.89]],
  },
  HEART: {
    pins: [
      heartPin(0,1.07), heartPin(-4.55,3.85), heartPin(4.11,3.1),
      heartPin(-4.57,4.82,-1), heartPin(-.08,-4.25), heartPin(4.38,2.4,-1),
      heartPin(2.95,5.82), heartPin(-3.27,6.28), heartPin(-4.4,1.15),
      heartPin(-5.57,1.63,-1), heartPin(6.11,4.53), heartPin(.2,-3.83,-1),
      heartPin(-.32,-2.42), heartPin(4.85,5.9,-1), heartPin(-.9,4.22,-1), heartPin(4.24,-.88),
    ],
    gifts: [[-1.84,4.4,4.03],[6.72,2.13,-3.12],[-2.48,-2.72,3.37],[1.84,4.4,-4.04],[-6.72,2.13,3.05],[2.5,-2.68,3.4],[-2.22,1.45,-4.86]],
  },
  GIFT: {
    pins: [
      parcel(-3.42,-1.32,4.9), parcel(3.53,-1.97,4.9), parcel(3.78,-4.98,4.9),
      parcel(-3.6,-1.14,-4.85), parcel(-2.86,-5.21,4.9), parcel(-6.57,-3.38,2.1),
      parcel(6.33,-1.13,-.42), parcel(3.3,-4.84,-4.86), parcel(6.35,-4.53,-1.35),
      parcel(-6.62,-5.21,-2.5), parcel(3.3,2.07,5.03), parcel(-4.06,3.49,.95),
      parcel(6.4,-2.52,2.56), parcel(-3.69,-5.38,-4.85), parcel(3.86,3.5,2.32), parcel(3,-1.09,-4.85),
    ],
    gifts: [parcel(-4.16,2,5),parcel(6.46,-4.94,2.28),parcel(-1.8,-3.67,-4.86),parcel(3.12,2,-5),parcel(1.81,-3.67,4.92),parcel(-6.49,.3,-2.35),parcel(-5.13,-3.52,4.83)],
  },
}

function* placeOrnaments(name: Figure, data: Uint8Array) {
  const store = (start: number, points: Point[]) => {
    points.forEach((p,j) => {
      const offset = (start+j)*4
      for (let k=0; k<3; k++) data[offset+k] = Math.round(128+p[k]*12)
      data[offset+3] = 255
    })
  }
  const trim = outline(name)
  yield
  // Leave a clear margin around the lights and the star's narrow points.
  const border = new Uint8Array(256*256)
  for (const [x,y] of trim) {
    const column = Math.round(128+x*12), row = Math.round(128+y*12)
    for (let j=row-8; j<=row+8; j++) {
      border.fill(1, j*256+column-8, j*256+column+9)
    }
  }
  yield
  const { pins, gifts } = anchors[name]
  const slots: Point[] = [...pins]
  const occupied = [...pins, ...gifts]
  const rand = randomSeries(1001)
  // Pick well-separated surface samples for larger albums, once per preset.
  while (slots.length < giftStart - photoStart) {
    let best = -1, chosen = slots[0]
    for (let c=0; c<28; c++) {
      const o = 4*Math.floor(rand()*garlandStart)
      if (data[o+3] > 180 || border[data[o+1]*256+data[o]]) continue
      const x = (data[o]-128)/12, y = (data[o+1]-128)/12
      let score = Infinity
      for (const p of occupied) {
        score = Math.min(score, (x-p[0])**2+(y-p[1])**2)
        if (score <= best) break
      }
      if (score > best) {
        best = score
        const z = (data[o+2]-128)/12
        chosen = [x, y, z+Math.sign(z)*.76]
      }
    }
    slots.push(chosen)
    occupied.push(chosen)
    if (slots.length % 16 === 0) yield
  }
  store(garlandStart, trim)
  store(photoStart, slots)
  store(giftStart, gifts)
}

const builders = { STAR: star, HEART: heart, GIFT: gift }
const cached = new Map<Figure, Uint8Array>()
function* buildFigure(name: Figure) {
  const data = new Uint8Array(band*2)
  const rand = randomSeries(1407)
  let i = 0
  const put: Ink = (x,y,z,normal,glint,ribbon=false) => {
    data[i] = Math.round(128 + x*12)
    data[i+1] = Math.round(128 + y*12)
    data[i+2] = Math.round(128 + z*12)
    data[i+3] = glint*255
    const inv = 127 / Math.hypot(...normal)
    for (let k=0; k<3; k++) data[i+band+k] = Math.round(128 + normal[k]*inv)
    data[i+band+3] = ribbon ? 255 : 0
  }
  const build = builders[name]
  for (; i < garlandStart*4; i += 4) {
    build(rand, put)
    if ((i+4) % (512*4) === 0) yield
  }
  yield* placeOrnaments(name, data)
  cached.set(name, data)
}

// Each preset keeps its own random stream. An early tap finishes only the
// outstanding work for that preset, with exactly the same particle positions.
const pending = new Map<Figure, Generator<void>>([
  ['STAR', buildFigure('STAR')], ['HEART', buildFigure('HEART')], ['GIFT', buildFigure('GIFT')],
])
function advance(name: Figure) {
  if (pending.get(name)!.next().done) pending.delete(name)
}

export function figureData(name: Figure) {
  while (pending.has(name)) advance(name)
  return cached.get(name)!
}

export function warmFigures() {
  let id = 0
  const idle = typeof requestIdleCallback === 'function'
  function schedule() {
    if (!pending.size) return
    id = idle ? requestIdleCallback(run, {timeout: 120}) : requestAnimationFrame(() => run())
  }
  function run(deadline?: IdleDeadline) {
    const next = pending.keys().next()
    if (next.done) return
    const end = performance.now() + Math.min(1, deadline?.timeRemaining() ?? 1)
    do {
      advance(next.value)
    } while (pending.has(next.value) && performance.now() < end)
    schedule()
  }
  schedule()
  return () => idle ? cancelIdleCallback(id) : cancelAnimationFrame(id)
}
