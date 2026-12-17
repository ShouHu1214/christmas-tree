// Build-time substitution keeps the cache specific to both this release and this path.
const prefix = 'noel:' + self.registration.scope + ':'
const version = prefix + "9eba03b8599dd584"
const core = ["index.html","play.html","manifest.webmanifest","noel.svg","noel-180.png","noel-192.png","noel-512.png","assets/index-BdFKBJdx.css","assets/index-C9stLwXd.js","assets/Scene-CDbNXEK-.js","photos/top.jpg"]
const optional = ["assets/vision.worker-DNyhhMnP.js","assets/vision_bundle-WOoBLUQl.js","vision/gesture_recognizer.task","vision/vision_wasm_internal.js","vision/vision_wasm_internal.wasm","vision/vision_wasm_nosimd_internal.js","vision/vision_wasm_nosimd_internal.wasm"]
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
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== version).map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})

// Do not hold up installation of the tree for the much larger hand model.
self.addEventListener('message', event => {
  if (event.data !== 'warm') return
  event.waitUntil((async () => {
    const cache = await caches.open(version)
    const simd = WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]))
    const selected = optional.filter(f => !f.includes('vision_wasm') || f.includes('nosimd') !== simd)
    await Promise.allSettled(selected.map(async file => {
      const url = absolute(file)
      if (!(await cache.match(url))) await cache.add(new Request(url, {cache:'reload'}))
    }))
  })())
})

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
    if (cached) return cached
    const response = await fetch(event.request)
    if (response.ok && response.status === 200) {
      try { await cache.put(key, response.clone()) } catch { /* Quota can be limited on mobile. */ }
    }
    return response
  })())
})
