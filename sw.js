const CACHE = "smart-cafe-v7";
const SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./verse.css",
  "./app.js",
  "./verse.js",
  "./data.js",
  "./manifest.webmanifest",
  "./assets/smart-cafe-logo-round.svg",
  "./assets/smart-cafe-logo-vector.svg",
  "./assets/verse/gsap.min.js",
  "./assets/verse/archivo-latin-wdth-normal.woff2",
  "./assets/verse/cup-pink.webp",
  "./assets/verse/cup-matcha.webp",
  "./assets/verse/cup-caramel.webp",
  "./assets/verse/cup-iced.webp",
  "./assets/verse/cup-mocha.webp",
  "./assets/verse/cup-straw.webp",
  "./assets/verse/bean1.webp",
  "./assets/verse/bean2.webp",
  "./assets/verse/bean3.webp",
  "./assets/verse/berry1.webp",
  "./assets/verse/berry2.webp",
  "./assets/verse/blossom.webp",
  "./assets/verse/choc1.webp",
  "./assets/verse/choc2.webp",
  "./assets/verse/drop.webp",
  "./assets/verse/ice1.webp",
  "./assets/verse/ice2.webp",
  "./assets/verse/leaf1.webp",
  "./assets/verse/leaf2.webp",
  "./assets/verse/milk.webp",
  "./assets/verse/petal1.webp",
  "./assets/verse/petal2.webp",
  "./assets/verse/petal3.webp",
  "./assets/verse/menu-pink-lumi-latte.webp",
  "./assets/verse/menu-turquoise-lumi-latte.webp",
  "./assets/verse/15-mocha.webp",
  "./assets/verse/16-caramel-macchiato.webp",
  "./assets/verse/21-matcha-latte.webp",
  "./assets/verse/22-strawberry-matcha-latte.webp",
  "./assets/verse/kiosk-pink-lumi-v3.webp",
  "./assets/verse/kiosk-turquoise-lumi-v3.webp",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./fonts/Outfit.ttf"
];

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) { return cache.addAll(SHELL); }));
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  event.respondWith(
    caches.match(req).then(function (hit) {
      var fetchPromise = fetch(req).then(function (res) {
        if (res && res.ok && (req.url.indexOf(self.location.origin) === 0 || req.url.indexOf("cdn.jsdelivr.net") !== -1)) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || fetchPromise;
    })
  );
});
