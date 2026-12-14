// 붕어빵 타이쿤 서비스 워커
// 접속할 때마다 서버의 최신 파일을 먼저 받아 와요(GitHub에 올린 수정이 바로 적용).
// 인터넷이 없으면 마지막으로 저장해 둔 파일로 실행해요.
const CACHE = 'golmok-bungeo-v2';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'favicon.png', 'icon-192.png', 'icon-512.png',
  'assets/fish_raw.png', 'assets/fish_under.png', 'assets/fish_good.png', 'assets/fish_gold.png', 'assets/fish_dark.png', 'assets/fish_burnt.png',
  'assets/tool_batter.png', 'assets/fill_red.png', 'assets/fill_cream.png', 'assets/fill_sweet.png', 'assets/fill_pizza.png', 'assets/mold_empty.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('golmok-bungeo-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); return res; })));
    return;
  }
  if (u.origin !== location.origin) return;
  e.respondWith(
    fetch(r, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
      return res;
    }).catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
