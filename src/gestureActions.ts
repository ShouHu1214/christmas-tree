import type { Gesture } from './hand'
import type { TreeState } from './settings'

export const actionNames = {
  NONE: '未绑定',
  FORMED: '聚合',
  CHAOS: '散开',
  STAR: '五角星',
  HEART: '爱心',
  GIFT: '礼物盒',
  SHAPE: '自定形态',
  RESET: '复位视角',
  WALL: '展示照片',
} as const

export type Action = TreeState | 'NONE' | 'RESET' | 'WALL'
export type Bindings = Record<Gesture, Action> & {
  custom: { mask: number; action: Action }[]
}

export const defaultActions: Bindings = {
  Open_Palm: 'CHAOS',
  Closed_Fist: 'FORMED',
  Victory: 'HEART',
  Pointing_Up: 'STAR',
  Thumb_Up: 'GIFT',
  Thumb_Down: 'NONE',
  ILoveYou: 'NONE',
  Pinch: 'WALL',
  custom: [],
}

export function shapeText(value: string) {
  return Array.from(value.replace(/[\u200B\uFEFF]/g, '')).slice(0, 4).join('')
}

export function actionLabel(action: Action) {
  if (typeof action === 'object') return action.shape.trim() ? actionNames.SHAPE : '未填图案'
  return actionNames[action]
}

export function assigned(action: Action) {
  return typeof action === 'object' ? !!action.shape.trim() : action !== 'NONE'
}

function readAction(value: unknown, fallback: Action): Action {
  if (typeof value === 'object' && value && 'shape' in value && typeof value.shape === 'string') {
    return { shape: shapeText(value.shape) }
  }
  if (typeof value === 'string' && value !== 'SHAPE' && Object.hasOwn(actionNames, value)) return value as Action
  return fallback
}

// Keep existing choices across upgrades, ignoring unknown gestures and actions.
export function readBindings(raw: string): Bindings {
  const result: Bindings = { ...defaultActions, custom: [] }
  try {
    const saved = JSON.parse(raw)
    for (const key of Object.keys(defaultActions) as (keyof Bindings)[]) {
      if (key === 'custom') continue
      // The first release saved NONE even for gestures the user never edited.
      if (!saved?.version && saved?.[key] === 'NONE' &&
          (key === 'Pointing_Up' || key === 'Victory' || key === 'Thumb_Up')) continue
      result[key] = readAction(saved?.[key], defaultActions[key])
    }
    if (Array.isArray(saved?.custom)) {
      for (const item of saved.custom) {
        const mask = item?.mask
        if (Number.isInteger(mask) && mask > 0 && mask < 32 && !result.custom.some(c => c.mask === mask)) {
          result.custom.push({ mask, action: readAction(item.action, 'NONE') })
        }
      }
    }
  } catch { /* Use the original controls when storage is corrupt. */ }
  return result
}
