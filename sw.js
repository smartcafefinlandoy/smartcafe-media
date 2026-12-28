const CACHE = "smartcafe-v20261228-globe9-sctl86";
const SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./menu-customizer.css",
  "./menu-customizer.js",
  "./sensory-experience.css",
  "./sensory-experience.js",
  "./hyperbolic-clock.css",
  "./hyperbolic-clock.js",
  "./logo-gradient.css",
  "./verse.css",
  "./showcase.css",
  "./site-dark.css",
  "./v9-vision.css",
  "./v9-globe.css",
  "./v9-lumi.css",
  "./app.js",
  "./verse.js",
  "./showcase.js?v=20261228bp",
  "./v9-globe.js",
  "./assets/globe-world-land.js",
  "./v9-lumi.js",
  "./lumi-brain.js",
  "./lumi-concierge.css",
  "./lumi-concierge.js",
  "./ambient-music.js",
  "./legal-footer.js",
  "./i18n-global.css",
  "./i18n-global.js",
  "./data.js",
  "./manifest.webmanifest",
  "./assets/foam-print-lumi.webp",
  "./assets/foam-print-lumi-pink.webp",
  "./assets/smart-cafe-ambient.mp3",
  "./assets/finland-map-3d.webp",
  "./assets/globe-crystal-turquoise.jpg",
  "./assets/globe-crystal-pink.jpg",
  "./assets/lower/lumi-mascot-cut.webp",
  "./assets/lower/lumi-mascot-pink-cut.webp",
  "./assets/smart-cafe-logo-round.svg",
  "./assets/smart-cafe-logo-vector.svg",
  "./assets/smart-cafe-logo-mark-gradient.svg",
  "./assets/verse/gsap.min.js",
  "./assets/verse/archivo-latin-wdth-normal.woff2",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/lumi-main.png",
  "./fonts/Outfit.ttf",
  "./lumi-track-sprite.css?v=20261227p61",
  "./lumi-track-sprite.js?v=20261227p61",
  "./assets/lumi/lumi-track-pink-sprite.webp?v=20261227p61",
  "./assets/lumi/lumi-track-turq-sprite.webp?v=20261227p61"
];

function isFreshAsset(req) {
  if (req.mode === "navigate") return true;
  var dest = req.destination;
  if (dest === "document" || dest === "script" || dest === "style") return true;
  var path = new URL(req.url).pathname;
  if (/lumi-brain\.js$|live-lumi\.js$|sc-analytics\.js$/.test(path)) return true;
  return /\.(?:html|js|css|json|webmanifest)$/.test(path);
}

function isMediaBypass(req) {
  if (req.headers && req.headers.has("range")) return true;
  var dest = req.destination;
  if (dest === "video" || dest === "audio") return true;
  var path = new URL(req.url).pathname;
  if (path.indexOf("/assets/video/") !== -1) return true;
  return /\.(?:mp4|webm|m4v|mov|mp3|m4a)$/i.test(path);
}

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
  if (isMediaBypass(req)) return;
  var url = req.url;
  if (url.indexOf(self.location.origin) !== 0 && url.indexOf("cdn.jsdelivr.net") === -1) return;

  if (isFreshAsset(req)) {
    event.respondWith(
      fetch(req, { cache: "no-store" }).then(function (res) {
        if (res && res.ok && res.status === 200) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () { return caches.match(req); })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (hit) {
      var fetchPromise = fetch(req).then(function (res) {
        if (res && res.ok && res.status === 200) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || fetchPromise;
    })
  );
});
