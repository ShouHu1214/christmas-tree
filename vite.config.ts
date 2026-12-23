import { cpSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  build: { target: ['es2020', 'safari16'], copyPublicDir: false },
  plugins: [react(), {
    name: 'noel-offline',
    apply: 'build',
    closeBundle() {
      // Retain upstream originals in source only. No portrait in the
      // published site, installation archive or service worker cache.
      for (const name of readdirSync('public')) {
        if (name !== 'photos') cpSync('public/' + name, 'dist/' + name, { recursive: true })
      }
      const assets = readdirSync('dist/assets').map(name => 'assets/' + name)
      const deferred = (file: string) => /vision_bundle|vision\.worker|\.mp3$/.test(file)
      // Older service workers intercept index.html, including URLs with a query.
      // This path gives existing installs an immediate way to open the revised app.
      writeFileSync('dist/play.html', readFileSync('dist/index.html'))
      writeFileSync('dist/latest.html', readFileSync('dist/index.html'))
      const core = [
        'index.html', 'play.html', 'manifest.webmanifest', 'noel.svg', 'noel-180.png', 'noel-192.png', 'noel-512.png',
        ...assets.filter(file => !deferred(file)),
      ]
      const optional = [
        ...assets.filter(deferred),
        ...readdirSync('dist/vision').map(name => 'vision/' + name),
      ]
      const template = readFileSync('sw.js', 'utf8')
      const hash = createHash('sha256').update(template)
      for (const file of [...core,...optional]) hash.update(file).update(readFileSync('dist/' + file))
      writeFileSync('dist/sw.js', template
        .replace('__RELEASE__', JSON.stringify(hash.digest('hex').slice(0, 16)))
        .replace('__CORE__', JSON.stringify(core))
        .replace('__OPTIONAL__', JSON.stringify(optional)))
      writeFileSync('dist/.nojekyll', '')
    }
  }],
})
