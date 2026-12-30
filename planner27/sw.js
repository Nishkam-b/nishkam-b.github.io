// Offline support. The page is network-first so updates arrive at once; everything else is cached as it is used.
// Other tools share this origin, so only caches with our own prefix are ever touched.
const PREFIX = 'planner27-'
const CACHE = PREFIX + 'v1'
const SHELL = ['./', './manifest.webmanifest', './icon-192.png', './icon-512.png']
const FONTS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com']

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  const { request } = e
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (request.mode === 'navigate') {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE)
      try {
        const res = await fetch(request)
        if (res.ok) e.waitUntil(cache.put('./', res.clone()))
        return res
      } catch {
        return (await cache.match('./')) || Response.error()
      }
    })())
  } else if (FONTS.includes(url.origin) || url.href.startsWith(self.registration.scope)) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE)
      const hit = await cache.match(request)
      const fresh = fetch(request).then((res) => { if (res.ok || res.type === 'opaque') cache.put(request, res.clone()); return res })
      if (!hit) return fresh
      e.waitUntil(fresh.catch(() => {}))
      return hit
    })())
  }
})
