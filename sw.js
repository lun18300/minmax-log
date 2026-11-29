// Offline support. Bump CACHE when the icons or manifest change; index.html is
// fetched fresh whenever the network answers, so app updates need no bump.
const CACHE = "minmax-phase2-v1";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];
const NETWORK_TIMEOUT_MS = 3000;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  if (request.mode === "navigate") {
    event.respondWith(freshPageOrCached(request));
  } else if (url.origin === self.location.origin || FONT_HOSTS.includes(url.host)) {
    event.respondWith(cachedOrFetch(request));
  }
});

// The app page: use the network when it answers quickly (so updates arrive),
// otherwise the cached copy (so a weak gym signal never blocks logging).
async function freshPageOrCached(request) {
  const cached = await caches.match("./index.html");
  try {
    const response = await Promise.race([
      fetch(request),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), cached ? NETWORK_TIMEOUT_MS : 60000)),
    ]);
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put("./index.html", copy));
    }
    return response;
  } catch {
    return cached ?? Response.error();
  }
}

async function cachedOrFetch(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok || response.type === "opaque") {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(request, copy));
  }
  return response;
}
