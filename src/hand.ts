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
function isPinch(points: Point[], aspect: number) {
  const distance = distances(points, aspect)
  const palm = distance(0, 9)
  if (palm < .025 || distance(4, 8) > palm * .33 || distance(4, 9) < palm * .4) return false
  let straight = 0
  for (const tip of [12, 16, 20]) {
    if (distance(0, tip) - distance(0, tip - 2) > palm * .14) straight++
  }
  return straight >= 2
}

function distances(points: Point[], aspect: number) {
  return (a: number, b: number) =>
    Math.hypot((points[a].x - points[b].x) * aspect, points[a].y - points[b].y)
}

export function handPose(points: Point[], label: Label | undefined, aspect: number): Gesture | null {
  if (points.length < 21) return null
  if (isPinch(points, aspect)) return 'Pinch'
  if (label && label.score >= .42) {
    if (Object.hasOwn(gestures, label.categoryName)) return label.categoryName as Gesture
    if (label.categoryName !== 'None') return null
  }
  const fingers = measureFingers(points, aspect)
  if (fingers && fingers.extended >= 3 && fingers.curled === 0) return 'Open_Palm'
  if (fingers?.curled === 4) return 'Closed_Fist'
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

// Confirm a pose across frames. Holding it should not undo later touch input.
export function poseTracker() {
  let previous: string | null = null
  let stable: string | null = null
  let frames = 0
  return (pose: string | null) => {
    frames = previous === pose ? frames + 1 : 1
    previous = pose
    if (!pose && frames >= 3) stable = null
    if (!pose || frames < 2 || stable === pose) return null
    stable = pose
    return pose
  }
}
