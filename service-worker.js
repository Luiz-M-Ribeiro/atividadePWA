const CACHE_NAME = "estacionamento-v1";
const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/login.html",
  "/style.css",
  "/script.js",
  "/firebase-config.js",
  "/manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((resp) => resp || fetch(event.request))
  );
});
