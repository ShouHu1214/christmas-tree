import assert from 'node:assert/strict'
import { wallTracker } from '../src/wallGestures.ts'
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
assert.equal(handPose(points(2), undefined, 1), 'Pointing_Up')
assert.equal(handPose(points(6), undefined, 1), 'Victory')
const raisedThumb = points(1)
raisedThumb[4].y = .36
assert.equal(handPose(raisedThumb, undefined, 1), 'Thumb_Up')
assert.equal(handPose(points(14), undefined, 1), null)

const confirm = poseTracker()
const accepted = []
function sample(time, value) {
  const action = confirm(value, time)
  if (action) accepted.push([time, action])
}
for (let i=0; i<=3; i++) sample(i*100, 'Victory')
sample(400, null)
for (let i=5; i<=11; i++) sample(i*100, i%2 ? 'Victory' : 'Thumb_Up')
assert.deepEqual(accepted, [])
for (let i=12; i<=19; i++) sample(i*100,'Pointing_Up')
sample(2000,null)
for (let i=21; i<=26; i++) sample(i*100,'Pointing_Up')
assert.deepEqual(accepted, [[1700,'Pointing_Up']])
for (let i=27; i<=32; i++) sample(i*100,'Thumb_Up')
for (let i=33; i<=41; i++) sample(i*100,'Victory')
assert.deepEqual(accepted.slice(1), [[3200,'Thumb_Up'],[3900,'Victory']])
for (let i=42; i<=50; i++) sample(i*100,null)
for (let i=51; i<=60; i++) sample(i*100,'Victory')
assert.deepEqual(accepted.slice(3), [[5600,'Victory']])
const stalled = poseTracker()
assert.deepEqual([0,90,190,1000,1100,1150].map(t=>stalled('Closed_Fist',t)), Array(6).fill(null))
assert.deepEqual(readBindings('not JSON'), defaultActions)
assert.deepEqual(readBindings('{"Open_Palm":"SHAPE","Closed_Fist":"unknown","custom":[null,{}]}'), defaultActions)
assert.equal(defaultActions.Open_Palm, 'CHAOS')
assert.equal(defaultActions.Closed_Fist, 'FORMED')
assert.equal(defaultActions.Pointing_Up, 'STAR')
assert.equal(defaultActions.Thumb_Up, 'GIFT')
assert.equal(defaultActions.Victory, 'HEART')
assert.equal(readBindings('{"Pointing_Up":"NONE"}').Pointing_Up, 'STAR')
assert.equal(readBindings('{"version":2,"Pointing_Up":"NONE"}').Pointing_Up, 'NONE')
assert.equal(assigned({ shape: ' ' }), false)
assert.equal(actionLabel({ shape: '★' }), '自定形态')
const saved = readBindings(JSON.stringify({ Pointing_Up: 'RESET', Victory: { shape: '新年快乐!' },
  custom: [{ mask: 2, action: { shape: '☀' } }, { mask: 2, action: 'RESET' }, { mask: -1 }, { mask: 33 }] }))
assert.deepEqual(saved.Victory, { shape: '新年快乐' })
assert.equal(saved.Pointing_Up, 'RESET')
assert.deepEqual(saved.custom, [{ mask: 2, action: { shape: '☀' } }])
assert.deepEqual(readBindings(JSON.stringify(saved)), saved)
console.log('Verified hand geometry, pose stability, default and custom gesture settings.')

const pinch = points(31)
pinch[4] = { x: .14, y: .39 }
pinch[8] = { x: .16, y: .36 }
const palmLabel = { categoryName: 'Open_Palm', score: .95 }
assert.equal(handPose(pinch, palmLabel, 1), 'Pinch')
assert.equal(handPose(pinch.map(p => ({ x: 1-p.x, y: p.y })), undefined, 1), 'Pinch')
assert.equal(handPose(pinch.map(p => ({ x: p.x*.75, y: p.y })), undefined, 4/3), 'Pinch')
const fist = points(0)
fist[4] = fist[8]
assert.equal(handPose(fist, undefined, 1), 'Closed_Fist')
assert.equal(readBindings('{"Closed_Fist":"CHAOS"}').Pinch, 'WALL')
assert.equal(readBindings('{"Pinch":"NONE"}').Pinch, 'NONE')

const wall = wallTracker()
const move = (time, x = 0, y = 0, pose = 'Open_Palm') =>
  wall.update(points(31).map(p => ({ x: p.x+x, y: p.y+y })), pose, .75, time)
assert.deepEqual([move(10),move(110,.08),move(210,.2)], [null,null,'NEXT'])
assert.deepEqual([move(310,.11),move(410),move(510,-.11)], [null,null,null])
assert.deepEqual([move(1000,.2),move(1100,.1),move(1200)], [null,null,'PREVIOUS'])
assert.deepEqual([move(2000),move(2100,.1,.1),move(2200,.2,.22)], [null,null,null])
wall.clear()
assert.deepEqual([move(3000),move(3100),move(3200,.3)], [null,null,null])
wall.clear()
assert.equal(move(4000,0,0,'Closed_Fist'), null)
assert.equal(move(4100,0,0,'Closed_Fist'), null)
assert.equal(move(4200,0,0,'Pinch'), null)
assert.equal(move(4300,0,0,'Closed_Fist'), null)
assert.equal(move(4400,0,0,'Closed_Fist'), null)
assert.equal(move(4500,0,0,'Closed_Fist'), null)
assert.equal(move(4600,0,0,'Closed_Fist'), null)
assert.equal(move(4700,0,0,'Closed_Fist'), 'CLOSE')
console.log('Verified photo wall pinch, mirrored swipes, cooldown, jitter and intentional fist exit.')
