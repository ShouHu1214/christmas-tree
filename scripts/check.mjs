import { readFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { runInNewContext } from 'node:vm'
import { gzipSync } from 'node:zlib'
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
const tracks = assets.filter(f => f.endsWith('.mp3'))
assert.equal(tracks.length, 1, 'Only the built-in music belongs in the site cache')
assert.ok(!JSON.parse(worker.match(/const core = (.+)/)[1]).includes(tracks[0]), 'Music must not block offline installation')
// Reproduce an offline media probe and a seek against the actual bundled track.
const song = readFileSync('dist/' + tracks[0])
const scope = 'https://example.test/christmas-tree/'
const track = new URL(tracks[0], scope)
const listeners = {}
runInNewContext(worker, {
  URL, Response, WebAssembly, location: new URL(scope),
  self: {registration:{scope}, addEventListener(name, fn) { listeners[name] = fn }},
  caches: { open: async () => ({ match: async url => url === track.href && new Response(song) }) },
})
async function readRange(range) {
  let pending
  listeners.fetch({ request: new Request(track, {headers:{range}}), respondWith(promise) { pending = promise } })
  return pending
}
const probe = await readRange('bytes=0-1')
assert.equal(probe.status, 206)
assert.equal(probe.headers.get('Content-Range'), 'bytes 0-1/' + song.length)
assert.deepEqual(Buffer.from(await probe.arrayBuffer()), song.subarray(0, 2))
const tail = await readRange('bytes=-64')
assert.deepEqual(Buffer.from(await tail.arrayBuffer()), song.subarray(-64))
assert.equal((await readRange('bytes=' + song.length + '-')).status, 416)
console.log('Verified music cache and offline audio range requests.')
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
const entry = text(assets.find(f=>/^assets\/index-.*\.js$/.test(f)))
for (const file of assets.filter(f=>/\.(task|wasm)$/.test(f))) {
  const bytes = readFileSync('dist/' + file)
  const packed = gzipSync(bytes, {level:9})
  const step = 512 * 1024
  for (let i = 0; i < packed.length; i += step) {
    const slice = packed.subarray(i, i + step)
    const id = createHash('sha256').update(slice).digest('hex')
    assert.ok(entry.includes(id), 'Missing part in app manifest for ' + file)
    assert.deepEqual(readFileSync('dist/hand/' + id + '.bin'), slice)
  }
}
console.log('Verified compressed gesture packs for both SIMD and compatibility mode.')
console.log('Verified offline assets, relative URLs, icon dimensions and gesture model hash.')
