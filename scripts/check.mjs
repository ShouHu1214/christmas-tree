import { readFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
const text = name => readFileSync('dist/' + name, 'utf8')
const worker = text('sw.js')
const assets = ['core','optional'].flatMap(name =>
  JSON.parse(worker.match(new RegExp('const ' + name + ' = (.+)'))[1]))
for (const asset of assets) {
  assert.ok(!asset.startsWith('/') && !asset.includes('://') && existsSync('dist/' + asset), asset)
}
assert.ok(assets.includes('index.html') && assets.includes('play.html'))
assert.equal(text('play.html'), text('index.html'))
assert.equal(text('latest.html'), text('index.html'))
assert.ok(assets.some(name => name.includes('vision.worker-')))
assert.ok(assets.some(f=>f.endsWith('.wasm')))
assert.ok(!assets.some(f=>f.startsWith('photos/')))
assert.ok(!existsSync('dist/photos'), 'Template portraits must stay out of the published build')
const manifest = JSON.parse(text('manifest.webmanifest'))
for (const icon of manifest.icons) {
  const png = readFileSync('dist/' + icon.src)
  assert.equal(png.readUInt32BE(16) + 'x' + png.readUInt32BE(20), icon.sizes)
}
assert.ok(!/(src|href)="(https?:|\/)/.test(text('index.html')))
const model = readFileSync('dist/vision/gesture_recognizer.task')
assert.equal(createHash('sha256').update(model).digest('hex'), '97952348cf6a6a4915c2ea1496b4b37ebabc50cbbf80571435643c455f2b0482')
console.log('Verified offline assets, relative URLs, icon dimensions and gesture model hash.')
