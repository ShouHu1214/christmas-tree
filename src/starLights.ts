// One small, transparent sprite per colour. The tree and the enlarged
// pinch preview share the same ten facets, rim and glints.
const palette = [
  ['#ff578d','#fff0cd','#c51563'],
  ['#43e9ff','#efffff','#2465de'],
  ['#ffbc35','#fffbe3','#e26314'],
  ['#c88aff','#fff0ff','#8842eb'],
  ['#46ffba','#edfff1','#00a488'],
]
export const starCount = palette.length

function paintStar(ctx: CanvasRenderingContext2D, index: number, tint?: string) {
  const [original, highlight, shadow] = palette[index % starCount]
  const colour = tint ?? original
  const pale = tint ? '#fffdf8' : highlight
  const shade = tint ? tint.replace(/[0-9a-f]{2}/gi, hex =>
    Math.round(parseInt(hex,16)*.63).toString(16).padStart(2,'0')) : shadow
  const glow = ctx.createRadialGradient(0,0,0,0,0,1)
  glow.addColorStop(0, pale)
  glow.addColorStop(.19, colour+'ea')
  glow.addColorStop(.38, colour+'9a')
  glow.addColorStop(.62, colour+'36')
  glow.addColorStop(1, colour+'00')
  ctx.fillStyle = glow
  ctx.fillRect(-1,-1,2,2)
  const corners = Array.from({length:10}, (_, i) => {
    const a = i*Math.PI/5, r = i%2 ? .255 : .58
    return [r*Math.sin(a),-r*Math.cos(a)] as const
  })
  const outline = new Path2D()
  corners.forEach(([x,y], i) => i ? outline.lineTo(x,y) : outline.moveTo(x,y))
  outline.closePath()
  ctx.fillStyle = colour
  ctx.fill(outline)
  for (let i=0; i<10; i++) {
    const a = corners[i], b = corners[(i+1)%10]
    const tip = i%2 ? b : a
    const facet = ctx.createLinearGradient(0,0,tip[0],tip[1])
    facet.addColorStop(0, i%2 ? pale : '#ffffff')
    facet.addColorStop(.42, i%2 ? colour : pale)
    facet.addColorStop(.84, i%2 ? shade : colour)
    facet.addColorStop(1, pale)
    ctx.beginPath()
    ctx.moveTo(0,0)
    ctx.lineTo(...a)
    ctx.lineTo(...b)
    ctx.closePath()
    ctx.fillStyle = facet
    ctx.fill()
  }
  ctx.lineJoin = 'round'
  ctx.strokeStyle = pale
  ctx.lineWidth = .019
  ctx.stroke(outline)
  const flare = ctx.createRadialGradient(0,0,0,0,0,.24)
  flare.addColorStop(0,'#ffffff')
  flare.addColorStop(1,pale+'00')
  ctx.fillStyle = flare
  ctx.fillRect(-.24,-.24,.48,.48)
  function glint(x: number, y: number, size: number) {
    ctx.save()
    ctx.translate(x,y)
    ctx.scale(size,size)
    ctx.beginPath()
    ctx.moveTo(0,-1.5)
    ctx.quadraticCurveTo(.06,-.08,1,0)
    ctx.quadraticCurveTo(.06,.08,0,1.5)
    ctx.quadraticCurveTo(-.06,.08,-1,0)
    ctx.quadraticCurveTo(-.06,-.08,0,-1.5)
    ctx.fillStyle = '#fffef4'
    ctx.fill()
    ctx.restore()
  }
  glint(-.17,-.22,.16)
  glint(.4,.31,.105)
  glint(-.57,.12,.06)
  glint(.32,-.47,.066)
}

// The whole strip is baked once per scene. A single, higher resolution
// tile is only needed when the user brings a star forward.
export function starCanvas(selected?: number, tint?: string) {
  const canvas = document.createElement('canvas')
  const size = selected === undefined ? 256 : 768
  const count = selected === undefined ? starCount : 1
  canvas.width = size*count
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  for (let i=0; i<count; i++) {
    ctx.setTransform(size/2,0,0,size/2,(i+.5)*size,size/2)
    paintStar(ctx,selected ?? i,tint)
  }
  return canvas
}
