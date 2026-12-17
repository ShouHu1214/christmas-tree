import { useEffect, useState } from 'react'
import type { useAlbum } from './album'
import { Icon } from './Icon'

function Thumbnail({ blob }: {blob: Blob}) {
  const [src, setSrc] = useState('')
  useEffect(() => {
    const url = URL.createObjectURL(blob)
    setSrc(url)
    return () => URL.revokeObjectURL(url)
  }, [blob])
  return <img src={src || undefined} loading="lazy" alt="本地照片"/>
}

export function AlbumPanel({ photos, busy, local, add, remove, openWall }: ReturnType<typeof useAlbum> & { openWall: (index?: number) => void }) {
  return <>
    <label className="upload primary"><Icon name="plus"/>{busy || '从相册添加照片'}
      <input type="file" accept="image/*" multiple disabled={!!busy} onChange={e => {
        const files = Array.from(e.target.files || [])
        e.target.value = ''
        if (files.length) void add(files)
      }}/>
    </label>
    <button className="toGestures" onClick={() => openWall()} disabled={!!busy}>
      <Icon name="photo"/>打开照片墙<Icon name="down" size={16}/>
    </button>
    <p className="note">{local ? '仅保存在此浏览器，分享链接不会分享照片。' : '本地存储不可用，本次添加仅临时生效。'}支持多选。</p>
    {photos.length ? <>
      <div className="sheetHead"><h3>{photos.length} 张照片</h3>
        <button disabled={!!busy} onClick={() => remove('clear')}>清空并恢复默认</button></div>
      <div className="grid">{photos.map(({ id, blob }, i) => <div key={id}>
        <button className="viewThumb" aria-label={'查看第 ' + (i + 1) + ' 张照片'} onClick={() => openWall(i)}><Thumbnail blob={blob}/></button>
        <button disabled={!!busy} aria-label={'删除第 ' + (i + 1) + ' 张照片'} onClick={() => remove(id)}><Icon name="close" size={16}/></button>
      </div>)}</div>
    </> : <p className="note">正在使用原项目的默认照片。添加照片后，树上会自动换成你的照片。</p>}
  </>
}
