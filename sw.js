const CACHE_NAME = 'sci-eng-quest-all10-v10';
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './assets/prof_nova.png',
  './assets/sparky.png',
  './assets/boss_oblivion.png',
  './assets/lab_bg.png',
  './assets/title_bg.jpg',
  './assets/map_bg.jpg',
  './assets/boss_arena_bg.jpg',
  './assets/shop_bg.jpg',
  './assets/shop_heart.jpg',
  './assets/shop_shield.jpg',
  './assets/shop_lens.jpg',
  './assets/shop_aura.jpg',
  './assets/journal_bg.jpg',
  './assets/cert_frame.jpg',
  './assets/ch02_bg.jpg',
  './assets/ch03_bg.jpg',
  './assets/ch04_bg.jpg',
  './assets/ch05_bg.jpg',
  './assets/ch06_bg.jpg',
  './assets/ch07_bg.jpg',
  './assets/ch08_bg.jpg',
  './assets/ch09_bg.jpg',
  './assets/ch10_bg.jpg',
  './assets/comic/panel_01.jpg',
  './assets/comic/panel_02.jpg',
  './assets/comic/panel_03.jpg',
  './assets/comic/panel_04.jpg',
  './assets/comic/panel_05.jpg',
  './assets/comic/panel_06.jpg',
  './assets/comic/panel_07.jpg',
  './assets/comic/panel_08.jpg',
  './assets/comic/panel_09.jpg',
  './assets/comic/panel_10.jpg',
  './assets/comic/panel_11.jpg',
  './assets/comic/panel_12.jpg',
  './assets/comic/panel_13.jpg',
  './assets/comic/panel_14.jpg',
  './assets/comic/panel_15.jpg',
  './assets/comic/lesson_01.jpg',
  './assets/comic/lesson_02.jpg',
  './assets/comic/lesson_03.jpg',
  './assets/comic/lesson_04.jpg',
  './assets/comic/lesson_05.jpg',
  './assets/comic/lesson_06.jpg',
  './assets/comic/lesson_07.jpg',
  './assets/comic/lesson_08.jpg',
  './assets/comic/boss_battle.jpg',
  './assets/comic/l1_p1.jpg',
  './assets/comic/l1_p2.jpg',
  './assets/comic/l2_p2.jpg',
  './assets/comic/l2_p3.jpg',
  './assets/comic/l3_p2.jpg',
  './assets/comic/l4_p2.jpg',
  './assets/comic/l5_p1.jpg',
  './assets/comic/l6_p2.jpg',
  './assets/comic/l7_p2.jpg',
  './assets/comic/l8_p2.jpg',
  './assets/comic/boss_p1.jpg',
  './assets/comic/boss_p2.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((resp) => {
          if (resp && resp.status === 200 && resp.type === 'basic') {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return resp;
        })
        .catch(() => cached);
    })
  );
});
