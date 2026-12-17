import assert from 'node:assert/strict'
import { fingerMask, gestures, handPose, poseTracker } from '../src/hand.ts'
import { actionLabel, assigned, defaultActions, readBindings } from '../src/gestureActions.ts'

const points = mask => {
  const hand = Array.from({ length: 21 }, () => ({ x: .5, y: .9 }))
  hand[3] = { x: .33, y: .67 }
  hand[4] = { x: mask & 1 ? .14 : .46, y: .61 }
  for (let i = 1; i <= 4; i++) {
    const x = .25 + i * .12
    hand[1 + i * 4] = { x, y: .55 }
    hand[2 + i * 4] = { x, y: .42 }
    hand[4 + i * 4] = { x, y: mask & (1 << i) ? .21 : .66 }
  }
  return hand
}
for (let mask = 0; mask <= 31; mask++) {
  const hand = points(mask)
  assert.equal(fingerMask(hand, 1), mask)
  const mirrored = hand.map(p => ({ x: 1 - p.x * .75, y: p.y }))
  assert.equal(fingerMask(mirrored, 4/3), mask)
}
assert.equal(fingerMask([], 1), null)
assert.equal(handPose(points(31), undefined, 1), 'Open_Palm')
assert.equal(handPose(points(0), undefined, 1), 'Closed_Fist')
for (const categoryName of Object.keys(gestures)) {
  assert.equal(handPose(points(31), { categoryName, score: .9 }, 1), categoryName)
}
assert.equal(handPose(points(0), { categoryName: 'invalid', score: 1 }, 1), null)
assert.equal(handPose([], { categoryName: 'Open_Palm', score: 1 }, 1), null)
const confirm = poseTracker()
const pose = 'mask-2'
assert.deepEqual([pose,pose,pose,null,pose,pose,null,null,null,pose,pose].map(confirm),
  [null,pose,null,null,null,null,null,null,null,null,pose])
assert.deepEqual(readBindings('not JSON'), defaultActions)
assert.deepEqual(readBindings('{"Open_Palm":"SHAPE","Closed_Fist":"unknown","custom":[null,{}]}'), defaultActions)
assert.equal(defaultActions.Open_Palm, 'CHAOS')
assert.equal(defaultActions.Closed_Fist, 'FORMED')
assert.equal(assigned(defaultActions.Victory), false)
assert.equal(assigned({ shape: ' ' }), false)
assert.equal(actionLabel({ shape: '★' }), '自定形态')
const saved = readBindings(JSON.stringify({ Pointing_Up: 'RESET', Victory: { shape: '新年快乐!' },
  custom: [{ mask: 2, action: { shape: '☀' } }, { mask: 2, action: 'RESET' }, { mask: -1 }, { mask: 33 }] }))
assert.deepEqual(saved.Victory, { shape: '新年快乐' })
assert.equal(saved.Pointing_Up, 'RESET')
assert.deepEqual(saved.custom, [{ mask: 2, action: { shape: '☀' } }])
assert.deepEqual(readBindings(JSON.stringify(saved)), saved)
console.log('Verified hand geometry, pose stability, default and custom gesture settings.')
