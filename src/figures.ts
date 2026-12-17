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

const anchors: Record<Figure, { photos: Point[]; gifts: Point[] }> = {
  STAR: {
    photos: [[0,.45,4.69],[-3.7,.62,3.18],[3.7,.62,3.18],[-2.6,-3.8,2.8],[2.6,-3.8,2.8],[0,4.6,2.7]],
    gifts: [[-1.1,2.8,3.2],[5.4,1.2,-2.18],[-4,-5.6,1.82],[1.25,2.52,-3.5],[-5.5,1.25,2.28],[0,-2.4,-3.3],[4,-5.6,1.89]],
  },
  HEART: {
    photos: [[0,.85,4.21],[-4.1,3.65,4.44],[4.1,3.65,4.44],[-4.6,-.18,4.25],[4.6,-.18,4.25],[0,-4.22,3.4],[0,2.35,4.41]],
    gifts: [[-1.84,4.4,4.03],[6.72,2.13,-3.12],[-2.48,-2.72,3.37],[1.84,4.4,-4.04],[-6.72,2.13,3.05],[2.5,-2.68,3.4],[-2.22,1.45,-4.86]],
  },
  GIFT: {
    photos: [parcel(-3.42,-2.05,5),parcel(3.34,-2,5),parcel(3.42,-5.14,5),parcel(-3.4,-5.16,5),parcel(6.63,-2.27,-.45)],
    gifts: [parcel(-4.16,2,5),parcel(6.46,-4.94,2.28),parcel(-1.8,-3.67,-4.86),parcel(3.12,2,-5),parcel(1.81,-3.67,4.92),parcel(-6.49,.3,-2.35),parcel(-5.13,-3.52,4.83)],
  },
}

function placeOrnaments(name: Figure, data: Uint8Array) {
  const store = (start: number, points: Point[]) => {
    points.forEach((p,j) => {
      const offset = (start+j)*4
      for (let k=0; k<3; k++) data[offset+k] = Math.round(128+p[k]*12)
      data[offset+3] = 255
    })
  }
  const trim = outline(name)
  // Leave a clear margin around the lights and the star's narrow points.
  const border = new Uint8Array(256*256)
  for (const [x,y] of trim) {
    const column = Math.round(128+x*12), row = Math.round(128+y*12)
    for (let j=row-8; j<=row+8; j++) {
      border.fill(1, j*256+column-8, j*256+column+9)
    }
  }
  const { photos, gifts } = anchors[name]
  const slots = [...photos]
  const occupied = [...photos, ...gifts]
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
  }
  store(garlandStart, trim)
  store(photoStart, slots)
  store(giftStart, gifts)
}

const builders = { STAR: star, HEART: heart, GIFT: gift }
const cached = new Map<Figure, Uint8Array>()
export function figureData(name: Figure) {
  const previous = cached.get(name)
  if (previous) return previous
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
  for (; i < garlandStart*4; i += 4) builders[name](rand, put)
  placeOrnaments(name, data)
  cached.set(name, data)
  return data
}
