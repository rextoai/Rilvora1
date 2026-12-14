/* Rilvora: minimal service worker (PWA o‘rnatish uchun). Har doim tarmoqdan yuklaydi, eski keshni ushlab qolmaydi. */
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
