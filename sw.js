// 타이쿤 가게 메인 화면 서비스 워커 (게임별 서비스 워커는 각 폴더에 있어요)
// 접속할 때마다 최신 파일을 먼저 받아 오고, 인터넷이 없으면 저장해 둔 파일을 써요.
const CACHE = 'menu-v1';
self.addEventListener('install', e => { e.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', e => {
  // 예전 붕어빵 단일 앱 때의 캐시는 정리해요
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k === 'golmok-bungeo-v1' || (k.startsWith('menu-') && k !== CACHE)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  e.respondWith(
    fetch(r, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
      return res;
    }).catch(() => caches.match(r).then(m => m || Response.error()))
  );
});
