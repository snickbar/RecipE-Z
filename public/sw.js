// Minimal service worker whose only job is satisfying Chrome's Android installability
// requirement (a registered SW with a fetch handler). It deliberately caches nothing -- every
// request just passes straight through to the network -- so it can never be the reason the app
// looks stale after a deploy.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => event.respondWith(fetch(event.request)));
