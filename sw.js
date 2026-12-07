// 穿搭日記 service worker（參考 beauty-log）
// - 頁面：網路優先，離線時用快取
// - pics/ 角色圖：快取優先（檔案不會變）
// - 上傳的角色圖（raw.githubusercontent.com）：先給快取，背景更新
// - api.github.com：完全不攔截，資料一定是最新的
const SHELL = 'shell-v13', PICS = 'pics-v1', IMAGES = 'images-v1'
const BASE = new URL('./', self.location).pathname

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll([BASE, BASE + 'manifest.webmanifest', BASE + 'icons/icon-192.png'])))
  self.skipWaiting()
})
self.addEventListener('activate', (e) => {
  const keep = [SHELL, PICS, IMAGES]
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => !keep.includes(k)).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.hostname === 'api.github.com') return
  if (req.mode === 'navigate' && url.origin === self.location.origin) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then((res) => { const copy = res.clone(); caches.open(SHELL).then((c) => c.put(BASE, copy)); return res }).catch(() => caches.match(BASE)))
    return
  }
  if (url.origin === self.location.origin && (url.pathname.startsWith(BASE + 'pics/') || url.pathname.startsWith(BASE + 'icons/'))) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(PICS).then((c) => c.put(req, copy)) } return res })))
    return
  }
  if (url.hostname === 'raw.githubusercontent.com' && !url.searchParams.has('ai')) {
    e.respondWith(caches.open(IMAGES).then((cache) => cache.match(req).then((hit) => {
      const net = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res }).catch(() => hit)
      return hit || net
    })))
  }
})
