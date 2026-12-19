import { createContext, useContext, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { themes, type ThemeId } from './themes'
import { levels, type Quality } from './settings'

// Match the existing shaders. Most write display RGB directly. Packages
// and photos use Three's output conversion, and lamps use sqrt(linear).
function rgb(dye: string | number[], linear = false) {
  if (typeof dye !== 'string') return dye
  return new THREE.Color().setHex(parseInt(dye.slice(1),16),
    linear ? THREE.SRGBColorSpace : THREE.LinearSRGBColorSpace).toArray()
}
function palette(id: ThemeId) {
  const t = themes[id]
  const ground = 'ground' in t ? t.ground : t.strand
  return {
    // Crossfade the particle layers and the two former solid-gold ornament slots.
    tParticles: ['champagne','crystal','sakura','ice'].map(key => Number(id===key)),
    tFlecks: [Number(id==='classic'||id==='sakura'), Number(id==='classic')],
    tPine: t.pine.flatMap(c => rgb(c)),
    tDust: t.dust.flatMap(c => rgb(c)),
    tBulbs: [...t.bulbs,...t.strand,...ground].flatMap(c => rgb(c,true).map(Math.sqrt)),
    tLights: [...t.lights],
    tStrandScale: 'strandScale' in t ? [...t.strandScale] : [1,1],
    tBalls: t.balls.flatMap(c => rgb(c)),
    tIce: id === 'ice' ? [1,.74] : [0,1], // ranked colours, candy scale
    tGloss: t.gloss.flatMap(c => rgb(c)),
    tPaper: [...t.paper,...t.bow].flatMap(c => rgb(c,true)),
    tTop: t.top.flatMap(c => rgb(c)),
    tFinish: [...t.finish,id === 'classic' ? 0 : 1],
    tFrame: rgb(t.frame[0],true),
    tStars: t.stars.flatMap(c => rgb(c,true)),
  }
}

function makeTransition() {
  const first = palette('classic')
  const keys = Object.keys(first) as (keyof typeof first)[]
  const colors = Object.fromEntries(keys.map(k => [k, {value: new Float32Array(first[k])}])) as
    Record<keyof typeof first, THREE.IUniform<Float32Array>>
  const uniforms = {...colors, tMotion:{value:1}, tDim:{value:1}, tPrism:{value:0}}
  const preference = matchMedia('(prefers-reduced-motion: reduce)')
  let active: ThemeId | undefined
  let target = first
  let amount = 1
  const start = first
  let initialDim = 1
  function update(id: ThemeId, delta: number) {
    const reduced = preference.matches
    uniforms.tMotion.value = reduced ? 0 : 1
    if (active !== id) {
      amount = active ? 0 : 1
      initialDim = uniforms.tDim.value
      active = id
      target = palette(id)
      for (const k of keys) {
        const current = colors[k].value
        for (let i = 0; i < current.length; i++) start[k][i] = current[i]
      }
    } else if (amount === 1) return
    amount = reduced ? 1 : Math.min(1, amount + Math.min(.1,delta) / .8)
    const f = amount * amount * (3 - 2 * amount)
    uniforms.tDim.value = 1 - (1-initialDim)*(1-f) - .09 * Math.sin(f * Math.PI)
    for (const k of keys) {
      const out = colors[k].value
      for (let i = 0; i < out.length; i++) out[i] = start[k][i] + (target[k][i]-start[k][i])*f
    }
  }
  return {uniforms,update}
}

export const ThemeContext = createContext<ReturnType<typeof makeTransition>['uniforms'] | null>(null)
export function useTreeTheme() {
  return useContext(ThemeContext)!
}

export function useThemeTransition(id: ThemeId, quality: Quality, economy: boolean) {
  const state = useMemo(makeTransition, [])
  useFrame((_,delta) => {
    state.update(id, delta)
    const {tPrism,tMotion} = state.uniforms
    const detail = quality === levels.high ? 1 : quality === levels.medium ? .55 : 0
    tPrism.value = economy || !tMotion.value ? 0 : detail
  }, -1)
  return state.uniforms
}
