import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The upstream assets are identical. Keep all originals but transfer one copy per photo.
const photos = new Map<string, string>()
for (const name of readdirSync('public/photos').filter(n => /\.jpg$/i.test(n))) {
  photos.set(createHash('sha256').update(readFileSync('public/photos/' + name)).digest('hex'), name)
}
export default defineConfig({
  define: { __DEFAULT_PHOTOS__: JSON.stringify([...photos.values()]) },
  base: './',
  build: { target: ['es2020', 'safari16'] },
  plugins: [react(), {
    name: 'noel-offline',
    apply: 'build',
    closeBundle() {
      const assets = readdirSync('dist/assets').map(name => 'assets/' + name)
      const cameraAsset = (file: string) => /vision_bundle|vision\.worker/.test(file)
      // Older service workers intercept index.html, including URLs with a query.
      // This path gives existing installs an immediate way to open the revised app.
      writeFileSync('dist/play.html', readFileSync('dist/index.html'))
      writeFileSync('dist/latest.html', readFileSync('dist/index.html'))
      const core = [
        'index.html', 'play.html', 'manifest.webmanifest', 'noel.svg', 'noel-180.png', 'noel-192.png', 'noel-512.png',
        ...assets.filter(file => !cameraAsset(file)),
        ...Array.from(photos.values(), name => 'photos/' + name),
      ]
      const vision = [
        ...assets.filter(cameraAsset),
        ...readdirSync('dist/vision').map(name => 'vision/' + name),
      ]
      const template = readFileSync('sw.js', 'utf8')
      const hash = createHash('sha256').update(template)
      for (const file of [...core,...vision]) hash.update(file).update(readFileSync('dist/' + file))
      writeFileSync('dist/sw.js', template
        .replace('__RELEASE__', JSON.stringify(hash.digest('hex').slice(0, 16)))
        .replace('__CORE__', JSON.stringify(core))
        .replace('__VISION__', JSON.stringify(vision)))
      writeFileSync('dist/.nojekyll', '')
    }
  }],
})
