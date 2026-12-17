import type { TreeState } from './settings'

interface Point { x: number; y: number }
interface Label { categoryName: string; score: number }

// Estimate the four long fingers independently of hand tilt and camera mirroring.
// Exclude the thumb: it may cross the palm or rest beside a closed fist.
export function handPose(points: Point[], label: Label | undefined, aspect: number): TreeState | null {
  if (points.length < 21) return null
  if (label && label.score >= .42) {
    if (label.categoryName === 'Open_Palm') return 'CHAOS'
    if (label.categoryName === 'Closed_Fist') return 'FORMED'
    if (label.categoryName !== 'None') return null
  }
  function distance(a: number, b: number) {
    return Math.hypot((points[a].x - points[b].x) * aspect, points[a].y - points[b].y)
  }
  const palm = distance(0, 9)
  if (palm < .025) return null
  let extended = 0, curled = 0
  for (const base of [5, 9, 13, 17]) {
    const tip = base + 3, joint = base + 1
    const reach = (distance(0, tip) - distance(0, joint)) / palm
    const length = distance(base, joint) + distance(joint, tip)
    const straightness = distance(base, tip) / Math.max(length, .001)
    if (reach > .16 && straightness > .84) extended++
    else if (reach < -.04 || (straightness < .72 && reach < .1)) curled++
  }
  if (extended >= 3 && curled === 0) return 'CHAOS'
  if (curled === 4) return 'FORMED'
  return null
}

// Confirm a pose across frames. Holding it should not undo later touch input.
export function poseTracker() {
  let previous: TreeState | null = null
  let stable: TreeState | null = null
  let frames = 0
  return (pose: TreeState | null) => {
    frames = previous === pose ? frames + 1 : 1
    previous = pose
    if (!pose && frames >= 3) stable = null
    if (!pose || frames < 2 || stable === pose) return null
    stable = pose
    return pose
  }
}
