export const gestures = {
  Open_Palm: '张掌',
  Closed_Fist: '握拳',
  Victory: '剪刀手',
  Pointing_Up: '食指向上',
  Thumb_Up: '拇指向上',
  Thumb_Down: '拇指向下',
  ILoveYou: '我爱你',
  Pinch: '双指捏合',
} as const
export type Gesture = keyof typeof gestures

interface Point { x: number; y: number }
interface Label { categoryName: string; score: number }

// Checking the thumb and index first distinguishes a pinch from the three
// extended fingers that the open-palm fallback also accepts.
export function isPinch(points: Point[], aspect: number, holding = false) {
  const distance = distances(points, aspect)
  const palm = distance(0, 9)
  if (palm < .025 || distance(4, 8) > palm * (holding ? .5 : .33) || distance(4, 9) < palm * (holding ? .29 : .4)) return false
  let straight = 0
  for (const tip of [12, 16, 20]) {
    if (distance(0, tip) - distance(0, tip - 2) > palm * .14) straight++
  }
  return straight >= (holding ? 1 : 2)
}

function distances(points: Point[], aspect: number) {
  return (a: number, b: number) =>
    Math.hypot((points[a].x - points[b].x) * aspect, points[a].y - points[b].y)
}

export function handPose(points: Point[], label: Label | undefined, aspect: number): Gesture | null {
  if (points.length < 21 || distances(points, aspect)(0, 9) < .025) return null
  if (isPinch(points, aspect)) return 'Pinch'
  if (label && label.score >= .6) {
    if (Object.hasOwn(gestures, label.categoryName)) return label.categoryName as Gesture
    if (label.categoryName !== 'None') return null
  }
  const fingers = measureFingers(points, aspect)
  if (!fingers) return null
  const { mask, curled, extended, distance, palm } = fingers
  if (mask === 2 && curled === 3) return 'Pointing_Up'
  if (mask === 6 && curled === 2) return 'Victory'
  if (extended === 4) return 'Open_Palm'
  if (curled === 4) {
    const thumb = (distance(4, 17) - distance(3, 17)) / palm
    if (thumb > .09 && distance(4, 5) > palm * .48) {
      const vertical = (points[3].y - points[4].y) / palm
      if (vertical > .085) return 'Thumb_Up'
      if (vertical < -.085) return 'Thumb_Down'
      return null
    }
    return 'Closed_Fist'
  }
  return null
}

function measureFingers(points: Point[], aspect: number) {
  if (points.length < 21) return null
  const distance = distances(points, aspect)
  const palm = distance(0, 9)
  if (palm < .025) return null
  let extended = 0, curled = 0, mask = 0
  for (let i = 1; i <= 4; i++) {
    const base = 1 + i * 4, tip = base + 3, joint = base + 1
    const reach = (distance(0, tip) - distance(0, joint)) / palm
    const length = distance(base, joint) + distance(joint, tip)
    const straight = distance(base, tip) / Math.max(length, .001)
    if (reach > .16 && straight > .84) {
      mask |= 1 << i
      extended++
    } else if (reach < -.04 || (straight < .72 && reach < .1)) curled++
  }
  return { mask, extended, curled, distance, palm }
}

// Bit zero is the thumb, followed by index through pinky. Ambiguous bends
// abstain so that normal recognition can take over as the hand is moving.
export function fingerMask(points: Point[], aspect: number) {
  const fingers = measureFingers(points, aspect)
  if (!fingers || fingers.extended + fingers.curled < 4) return null
  const { mask, palm, distance } = fingers
  const width = distance(5, 17)
  if (width < palm * .38) return null
  const spread = (distance(4, 17) - distance(3, 17)) / palm
  const thumb = distance(4, 17) / width
  if (spread > .09 && thumb > 1.23) return mask | 1
  if (spread > .05 && thumb > 1.11) return null
  return mask
}

// Use elapsed camera time as well as sample count. A brief gap in tracking
// cannot release a held gesture, and a stalled frame cannot confirm one.
export function poseTracker() {
  let candidate: string | null = null, latched: string | null = null
  let since = 0, lastMatch = -Infinity, lastFrame = -Infinity, lastFire = -Infinity
  let frames = 0
  return (pose: string | null, now: number) => {
    if (now - lastFrame > 330 || pose !== candidate) {
      since = now
      candidate = pose
      frames = 0
    }
    lastFrame = now
    if (pose === latched && pose) lastMatch = now
    else if (now - lastMatch >= 660) latched = null
    if (!pose || latched === pose) return null
    frames++
    if (frames < 4 || now - since < 420 || now - lastFire < 680) return null
    latched = pose
    lastMatch = lastFire = now
    return pose
  }
}

// Only the leading and trailing edges reach React. Missing landmarks have
// a longer grace period than a visible release, especially on slow cameras.
export function photoTracker(onChange: (held: boolean) => void) {
  let held = false, since = 0, last = -Infinity, frames = 0, lastSeen = -Infinity
  return (match: boolean | null, now: number) => {
    if (match !== null) lastSeen = now
    if (now - last > 350) frames = 0
    last = now
    if (match === null || match === held) frames = 0
    else if (++frames === 1) since = now
    const lost = held && now - lastSeen >= 380
    if (lost || (frames >= (held ? 2 : 3) && now - since >= (held ? 90 : 155))) {
      held = !held
      frames = 0
      onChange(held)
    }
    return held
  }
}
