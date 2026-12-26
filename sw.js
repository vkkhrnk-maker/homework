// Офлайн-кэш оболочки приложения. Уроки и прогресс лежат в браузере и через этот файл не проходят.
const VERSION = '0f7a6a5cf0';
const CACHE = `homework-${VERSION}`;
const LANDING_ASSETS = ["learny-paper.css?v=d529a043ce", "learny-paper.js?v=d529a043ce", "learny-notebook.css?v=d529a043ce", "learny-notebook-landing.css?v=d529a043ce", "learny-notebook-open.js?v=d529a043ce", "learny-looks.css?v=d529a043ce", "learny-looks.js?v=d529a043ce"];
const SHELL = [...LANDING_ASSETS, './', 'index.html', 'landing.html', 'soft.html', 'blue.html', 'fromt.html', 'playful.html', 'playful-green.html', 'playful-bright.html', 'playful-yellow.html', 'learny.html', 'manifest.webmanifest', 'vendor/ts-fsrs.mjs', 'vendor/words.mjs', 'vendor/cards.mjs', 'vendor/chapter.mjs', 'icons/homework-mark-v1.png', 'icons/klyaksa-16.svg', 'icons/klyaksa-192.png', 'icons/klyaksa-512.png', 'icons/klyaksa-maskable-512.png', 'icons/klyaksa-touch.png',
  'icons/learny-wordmark-v1.png', 'icons/playful/book.svg', 'icons/playful/bubble.svg', 'icons/playful/calendar.svg', 'icons/playful/cup.svg', 'icons/playful/globe.svg', 'icons/playful/pencil.svg', 'icons/playful/microphone.svg', 'icons/playful/star.svg', 'icons/playful/cursor.svg', 'icons/playful/cursor-green.svg',
  'icons/learny-home/attach.svg', 'icons/learny-home/menu.svg', 'icons/learny-home/lesson-arrow.svg',
  'illustrations/past-stories-blue-v4.png', 'illustrations/modals-blue-v4.png', 'illustrations/future-blue-v4.png', 'illustrations/culture-b1-blue-v4.png', 'illustrations/culture-c1-blue-v4.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('homework-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // страница: сначала сеть, чтобы обновления приходили сразу; без сети — из кэша
  if (req.mode === 'navigate') {
    const root = new URL(self.registration.scope);
    if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return;
    const name = url.pathname.slice(root.pathname.length);
    const page = !name || name === 'english-homework.html' ? 'index.html' : name;
    if (!SHELL.includes(page) || !page.endsWith('.html')) return;
    e.respondWith(
      fetch(req, { cache: 'no-cache' })   // мимо HTTP-кэша: GitHub Pages разрешает держать страницу 10 минут
        .then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(page, copy)); } return res; })
        .catch(() => caches.match(page))
    );
    return;
  }

  // свои файлы, шрифты Google и SDK Claude: из кэша, в фоне обновляем; запросы к ИИ идут мимо
  const cacheable = url.origin === location.origin || ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'].includes(url.hostname);
  if (!cacheable) return;
  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req, url.origin === location.origin ? { cache: 'no-cache' } : {}).then(res => {
        if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
