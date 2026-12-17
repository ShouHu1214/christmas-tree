import { useLayoutEffect, useRef, useState } from 'react'
import { actionNames, defaultActions, shapeText, type Action, type Bindings } from './gestureActions'
import { gestures, type Gesture } from './hand'
import { Icon } from './Icon'

const hints: Record<Gesture, string> = {
  Open_Palm: '五指自然张开',
  Closed_Fist: '四指收进掌心',
  Victory: '食指和中指伸成 V 形',
  Pointing_Up: '只伸出食指',
  Thumb_Up: '握拳，拇指朝上',
  Thumb_Down: '握拳，拇指朝下',
  ILoveYou: '伸出拇指、食指和小指',
  Pinch: '拇指捏食指，其余三指伸展',
}

interface Props {
  actions: Bindings
  onChange: (next: Bindings) => void
  onPreview: (shape: string) => void
}

const fingers = ['拇指', '食指', '中指', '无名指', '小指']
const fingerNames = (mask: number) => fingers.filter((_, i) => mask & (1 << i)).join('、')

// Keep the composing text intact until the mobile keyboard commits the glyphs.
function PatternField({ name, value, onChange }: { name: string; value: string; onChange: (shape: string) => void }) {
  const [draft, setDraft] = useState<string | null>(null)
  return <input aria-label={name + '图案'} placeholder="1 至 4 个字或符号" value={draft ?? value}
    onCompositionStart={e => setDraft(e.currentTarget.value)}
    onCompositionEnd={e => { setDraft(null); onChange(shapeText(e.currentTarget.value)) }}
    onChange={e => draft === null ? onChange(shapeText(e.target.value)) : setDraft(e.target.value)}/>
}

export function GesturePanel({ actions, onChange, onPreview }: Props) {
  const [mask, setMask] = useState<number | null>(null)
  const editor = useRef<HTMLDivElement>(null)
  const editing = mask !== null
  useLayoutEffect(() => {
    if (editing) editor.current?.scrollIntoView({ block: 'nearest' })
  }, [editing])
  const { custom } = actions
  const duplicate = custom.findIndex(c => c.mask === mask)

  function row(name: string, hint: string, action: Action, update: (next: Action) => void, remove?: () => void) {
    return <div className="gestureRow" key={name}>
      <div className="binding">
        <span>{name}<small>{hint}</small></span>
        <span className="selection">
          <select aria-label={name} value={typeof action === 'object' ? 'SHAPE' : action}
            className={action === 'NONE' ? 'unbound' : ''} onChange={event => {
              const next = event.target.value
              update(next === 'SHAPE' ? { shape: '' } : next as Action)
            }}>
            {Object.entries(actionNames).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <Icon name="down" size={16}/>
        </span>
        {remove && <button aria-label={'删除' + name} className="deletePose" onClick={remove}><Icon name="close" size={17}/></button>}
      </div>
      {typeof action === 'object' && <div className="patternInput">
        <PatternField name={name} value={action.shape} onChange={shape => update({ shape })}/>
        <button disabled={!action.shape.trim()} onClick={() => onPreview(action.shape)}><Icon name="magic" size={16}/>预览</button>
      </div>}
    </div>
  }
  return <>
    <p className="gestureNote">选择手势功能，或选“自定形态”让粒子组成你输入的文字或符号。选“展示照片”后，保持手势看照片，松开收回，再做一次看下一张。</p>
    <div className="bindings">
      {(Object.keys(gestures) as Gesture[]).map(key => row(gestures[key], hints[key], actions[key],
        next => onChange({ ...actions, [key]: next })))}
      {custom.map(({ mask, action }, i) => row('自定' + (i+1), '伸出' + fingerNames(mask), action,
        next => onChange({ ...actions, custom: custom.map(c => c.mask === mask ? { mask, action: next } : c) }),
        () => {
          if (window.confirm('确定删除自定' + (i+1) + '和对应设置吗？')) {
            onChange({ ...actions, custom: custom.filter(c => c.mask !== mask) })
          }
        }))}
    </div>
    {mask === null ?
      <button className="addPose" onClick={() => setMask(0)}><Icon name="plus" size={16}/>添加自定义手势</button> :
      <div className="poseEditor" ref={editor}>
        <p>选择伸直的手指，其余手指弯曲。与原手势重合时，已绑定的自定义手势优先。</p>
        <div className="fingerOptions">
          {fingers.map((finger, i) => <button key={finger} aria-pressed={!!(mask & (1 << i))}
            onClick={() => setMask(mask ^ (1 << i))}>{finger}</button>)}
        </div>
        {duplicate >= 0 && <p role="status">指法已用于自定{duplicate+1}</p>}
        <div className="editButtons">
          <button onClick={() => setMask(null)}>取消</button>
          <button className="primary" disabled={!mask || duplicate >= 0} onClick={() => {
            onChange({ ...actions, custom: [...custom, { mask, action: 'NONE' }] })
            setMask(null)
          }}>添加手势</button>
        </div>
      </div>}
    <div className="gestureFoot">
      <span>仅保存在此设备</span>
      <button onClick={() => {
        if ((custom.length || Object.values(actions).some(a => typeof a === 'object' && 'shape' in a && a.shape.trim())) &&
            !window.confirm('恢复默认手势会清除自定义手势和图案，确定恢复吗？')) return
        onChange({ ...defaultActions })
        setMask(null)
      }}><Icon name="reset" size={16}/>恢复默认手势</button>
    </div>
  </>
}
