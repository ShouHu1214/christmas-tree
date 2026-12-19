// Display colours unless an exact shader RGB triple is supplied.
type Dye = string | [number, number, number]
type Five = [Dye, Dye, Dye, Dye, Dye]
type Theme = {
  name: string
  label: string
  // Shadow, midtone, lit needles, frosted tips.
  pine: [Dye, Dye, Dye, Dye]
  // Scattered needles, accent dust, sculpted ribbon.
  dust: [Dye, Dye, Dye, Dye]
  bulbs: [string, string, string, string, string, string, string]
  strand: [string, string]
  ground?: [string, string]
  // Spiral light diameters for the fine string and the brighter accents.
  strandScale?: [number, number]
  // Brightness, pulse speed, sweep strength, halo strength.
  lights: [number, number, number, number]
  balls: Five
  // Reflection, bounce, small ribbon, striped candy, small parcel.
  gloss: [Dye, Dye, Dye, Dye, Dye, Dye]
  // Packages, ribbon, highlight and contrasting bow, in linear lighting space after conversion.
  paper: [string, string, string, string, string, string, string]
  bow: [Dye, Dye, Dye]
  // Dark facet, bright facet, halo.
  top: [Dye, Dye, Dye]
  // Needle sheen, specular exponent, bauble highlight strength.
  finish: [number, number, number]
  stars: [string, string, string, string, string]
  frame: [string, string]
}

export const themes = {
  classic: {
    name:'松林圣夜', label:'经典',
    pine:[[.016,.135,.115],[.068,.3725,.2425],[.12,.61,.37],[.69,.95,.82]],
    dust:[[.18,.72,.55],[1,.82,.46],[.8,.62,.32],[1,.69,.22]],
    bulbs:['#ff613c','#ffcf63','#ffebb0','#89ffcd','#ff3444','#ffc169','#ffedc4'],
    strand:['#ffbc55','#ffe8a6'], lights:[1,1,0,1],
    balls:['#e52a34','#ffb83f','#bb102d','#ffda86','#cf1525'],
    gloss:[[1,.89,.64],[.26,.115,.03],[1,.87,.53],[.93,.08,.12],[1,.96,.81],'#fff2d9'],
    paper:['#e72b41','#117d6e','#157b68','#e72b41','#c91a36','#177d6d','#e72b41'],
    bow:[[1,.63,.12],[1,.87,.48],[1,.63,.12]], top:[[1,.55,.1],[1,.98,.72],[1,.75,.32]],
    finish:[0,58,.95], stars:['#ff578d','#43e9ff','#ffbc35','#c88aff','#46ffba'],
    frame:['#fff2d9','#ffdb77'],
  },
  sakura: {
    name:'樱雪之约', label:'樱粉',
    pine:['#672c4c','#da79a2','#ffafcf','#fff0f6'],
    dust:['#f6a9cc','#ffdeb5','#ffd6d9','#ffffff'],
    bulbs:['#fff4de','#ffacc9','#ffc18f','#fff4de','#ddc1ff','#ffacc9','#fff4de'],
    strand:['#7721ff','#a76eff'], strandScale:[1.32,1.18],
    ground:['#ffc89f','#fff4dc'], lights:[.88,1.12,0,.89],
    balls:['#fff9f1','#ffda9f','#c0e7fa','#fff1e4','#f5c4e7'],
    gloss:['#fff9f3','#513b49','#ffffff','#fa94ac','#fffaf2','#f6b3ce'],
    paper:['#ffc1d7','#ffcfb6','#c7b2fb','#f5aed1','#bddff9','#d9bef7','#ffb8b9'],
    bow:['#ffffff','#ffffff','#ffffff'], top:['#e87966','#fff8ee','#ff9bae'],
    finish:[.035,19,.52], stars:['#ff91c5','#ffca88','#d2acff','#ffebc9','#9edcff'],
    frame:['#fff4f0','#e7988b'],
  },
  ice: {
    name:'冰湖月色', label:'冰蓝',
    pine:['#092e51','#3189b9','#83dcff','#e5faff'],
    dust:['#65d6ff','#e3f8ff','#a8e9ff','#d1eaff'],
    bulbs:['#effbff','#83e9ff','#94bfff','#effbff','#c6c1ff','#83e9ff','#effbff'],
    strand:['#a9e5ff','#f4fdff'], lights:[.89,.83,.16,.8],
    // Pearl, brushed silver, cobalt, sapphire and ice violet.
    balls:['#ebeff7','#b7c3d6','#122d83','#2048ac','#c7abff'],
    gloss:['#ced9f8','#182344','#173785','#5573b7','#e8edf5','#d5ddeb'],
    paper:['#e6eaf2','#17388e','#183c9b','#dfe6f1','#dce3ef','#1b419c','#122f83'],
    bow:['#f1f4fb','#e2e8f7','#122f80'], top:['#61b3ec','#f4fdff','#79dfff'],
    finish:[.08,23,.38], stars:['#83dfff','#ecf3ff','#b7a0ff','#8caaff','#d4c3ff'],
    frame:['#f1faff','#98c3ee'],
  },
  // Keep the first release's storage key so saved selections survive the rename.
  champagne: {
    name:'流光金辉', label:'流光金辉',
    pine:['#7a4a1b','#e0a63b','#ffe99e','#fff4c8'],
    dust:['#ffa922','#ffe890','#ffcd51','#fff0a6'],
    bulbs:['#fff0bf','#ffbd38','#ffe586','#ffefbf','#ff982e','#ffca46','#ffd975'],
    strand:['#ffc239','#ffea94'], ground:['#ffb537','#ffdc75'], lights:[.93,.88,0,.68],
    balls:['#ffae27','#ffdf83','#ffeeca','#f6ecda','#ffbb40'],
    gloss:['#fff0b9','#492804','#ffbc19','#ffb12b','#fff1c7','#fff0ce'],
    paper:['#fff1cf','#ffe394','#ffdf7a','#fff1d2','#fff2ce','#ffe69a','#fff1cc'],
    bow:['#ffb20e','#fff4c8','#ffb318'], top:['#ffad1b','#fff4c8','#ffd053'],
    finish:[.04,62,.72], stars:['#ffca41','#ffab2c','#ffe699','#ffcf57','#ffedb6'],
    frame:['#fff3d9','#ffbf32'],
  },
  crystal: {
    name:'白夜水晶', label:'水晶',
    pine:['#5d7289','#b9cedc','#edf8ff','#ffffff'],
    dust:['#dae6ff','#ffffff','#c9f8ff','#f2ebff'],
    bulbs:['#f6fcff','#dce5f6','#e7deff','#ffffff','#afeaff','#eafaff','#fcf9ff'],
    strand:['#d9e7ff','#fbfdff'], strandScale:[.83,.92],
    ground:['#b6e9ff','#ded5ff'], lights:[.72,.72,0,.56],
    balls:['#e8f3ff','#c0cbd9','#edddfb','#d8f6ff','#f3f6ff'],
    gloss:['#f6faff','#223353','#95a1be','#af9bbf','#f6fcff','#e9edfa'],
    paper:['#e5eaf8','#c5badf','#e9f9ff','#bdc8d9','#ece4fc','#d2ddef','#eceef8'],
    bow:['#a3b1c6','#ffffff','#97a3be'], top:['#7990b7','#ffffff','#c5f2ff'],
    finish:[.07,42,.54], stars:['#daffff','#fffaff','#d8cdfd','#e9faff','#ddedff'],
    frame:['#f7faff','#bbcae5'],
  },
} satisfies Record<string, Theme>

export type ThemeId = keyof typeof themes
export const themeIds = Object.keys(themes) as ThemeId[]
export function readTheme(id: string): ThemeId {
  return themeIds.find(k => k === id) ?? 'classic'
}
