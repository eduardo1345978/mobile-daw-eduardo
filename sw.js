// Service worker = malý pomocník, ktorý si uloží súbory appky do mobilu.
// Vďaka nemu sa Sampler otvorí aj bez internetu (po prvom načítaní).
const CACHE = 'sampler-v10';
const SUBORY = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png',
  './fonts/chakra-petch-latin-500-normal.woff2', './fonts/chakra-petch-latin-600-normal.woff2',
  './fonts/chakra-petch-latin-ext-500-normal.woff2', './fonts/chakra-petch-latin-ext-600-normal.woff2'];

// Pri inštalácii: stiahni a ulož všetky súbory
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SUBORY)));
  self.skipWaiting();
});

// Pri novej verzii: zmaž staré uložené verzie
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(kluce =>
    Promise.all(kluce.filter(k => k !== CACHE).map(k => caches.delete(k)))));
});

// Pri každej požiadavke: najprv skús uložené, inak internet
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
