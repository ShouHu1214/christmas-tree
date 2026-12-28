// Build-time substitution keeps the cache specific to both this release and this path.
const prefix = 'noel:' + self.registration.scope + ':'
const version = prefix + "fd3b19635839e769"
const core = ["index.html","play.html","manifest.webmanifest","noel.svg","noel-180.png","noel-192.png","noel-512.png","assets/index-5lcEM-lp.css","assets/index-Sw-Rl_tE.js","assets/Scene-Nt4NIjqH.js"]
const optional = ["assets/snow-waltz-Ddd0N8Ho.mp3","assets/vision.worker-OXryZ-0A.js","assets/vision_bundle-WOoBLUQl.js","vision/gesture_recognizer.task","vision/vision_wasm_internal.js","vision/vision_wasm_internal.wasm","vision/vision_wasm_nosimd_internal.js","vision/vision_wasm_nosimd_internal.wasm"]
const absolute = path => new URL(path, self.registration.scope).href
const known = new Set([...core, ...optional].map(absolute))

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(version)
    await cache.addAll(core.map(file => new Request(absolute(file), {cache:'reload'})))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    const old = keys.filter(key => key.startsWith(prefix) && key !== version)
    // Keep already downloaded gesture binaries across the transition to parts.
    // The page checks each hash before use. Storage pressure must not block activation.
    if (old.length) {
      const binaries = optional.filter(file => /\.(task|wasm)$/.test(file))
      await Promise.allSettled(binaries.map(async file => {
        const hands = await caches.open('noel-hands:' + self.registration.scope)
        const url = absolute(file)
        if (await hands.match(url)) return
        for (const key of old) {
          const previous = await (await caches.open(key)).match(url)
          if (previous) { await hands.put(url, previous); return }
        }
      }))
    }
    await Promise.all(old.map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})

// Do not hold up installation of the tree for the much larger hand model.
self.addEventListener('message', event => {
  if (event.data !== 'warm-parts' && event.data !== 'warm') return
  event.waitUntil((async () => {
    const cache = await caches.open(version)
    const simd = WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]))
    // The app fetches the model and engine once, with progress and resume.
    const selected = optional.filter(f => !/\.(task|wasm)$/.test(f) &&
      (!f.includes('vision_wasm') || f.includes('nosimd') !== simd))
    await Promise.allSettled(selected.map(async file => {
      const url = absolute(file)
      if (!(await cache.match(url))) await cache.add(new Request(url, {cache:'reload'}))
    }))
  })())
})

// Media elements can ask for just the first two bytes or seek during a loop.
// Store a complete song and answer those single-range reads offline too.
async function audioRange(response, range) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(range)
  if (!match || (!match[1] && !match[2])) return response
  const blob = await response.blob()
  const start = match[1] ? Number(match[1]) : Math.max(0, blob.size - Number(match[2]))
  const end = match[1] && match[2] ? Math.min(Number(match[2]), blob.size - 1) : blob.size - 1
  if (start > end) return new Response(null, {status:416, headers:{'Content-Range':'bytes */' + blob.size}})
  return new Response(blob.slice(start, end + 1), {status:206, headers:{
    'Accept-Ranges':'bytes', 'Content-Type':'audio/mpeg', 'Content-Length':String(end - start + 1),
    'Content-Range':'bytes ' + start + '-' + end + '/' + blob.size
  }})
}

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return
  const request = new URL(event.request.url)
  if (request.origin !== location.origin) return
  request.search = ''
  if (request.href === self.registration.scope) request.pathname += 'index.html'
  const key = request.href
  // A shared update link must be able to get past previous cache-first workers.
  if (key === absolute('latest.html')) {
    event.respondWith(fetch(event.request, {cache:'no-cache'}).catch(async () => {
      const cached = await (await caches.open(version)).match(absolute('index.html'))
      return cached || Response.error()
    }))
    return
  }
  if (!known.has(key)) return
  event.respondWith((async () => {
    const cache = await caches.open(version)
    const cached = await cache.match(key)
    if (cached) {
      const range = event.request.headers.get('Range')
      return range && key.endsWith('.mp3') ? audioRange(cached, range) : cached
    }
    const response = await fetch(event.request)
    if (response.ok && response.status === 200) {
      try { await cache.put(key, response.clone()) } catch { /* Quota can be limited on mobile. */ }
    }
    return response
  })())
})
