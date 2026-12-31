/**
 * Mallouka Motors — Production PWA Service Worker (v4)
 * Comprehensive Offline Support, Multi-Tier Caching & Safe Fallbacks
 */

const CACHE_VERSION = "mallouka-v4";
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const PAGES_CACHE = `${CACHE_VERSION}-pages`;
const IMAGES_CACHE = `${CACHE_VERSION}-images`;

const PRECACHE_ASSETS = [
  "/",
  "/fr",
  "/en",
  "/ar",
  "/manifest.json",
  "/icon.png",
  "/icon-192.png",
  "/favicon.ico",
  "/assets/logo/mallouka-motors-logo-cropped.webp",
];

// Offline HTML fallback for navigation when completely offline
const OFFLINE_HTML = `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mallouka Motors — Mode Hors Ligne</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #fff; color: #0a1733; font: 1rem/1.6 system-ui, sans-serif; min-height: 100vh; border-bottom: 5rem solid #1550b0; padding: 4rem 1.5rem; }
    .card { max-width: 32rem; margin: 0 auto; border-top: 10px solid #d5071a; padding-top: 2rem; }
    .icon { color: #001c54; margin-bottom: 1rem; }
    h1 { font-size: 1.75rem; line-height: 1.2; color: #001c54; margin-bottom: 0.75rem; }
    p { color: #475672; margin-bottom: 1.75rem; }
    .btn { min-height: 3rem; padding: 0.75rem 1.5rem; background: #d5071a; color: #fff; font: inherit; font-weight: 700; border: 0; border-radius: 6px; cursor: pointer; }
    .btn:hover { background: #ad0414; }
    .contacts { margin-top: 2rem; display: grid; gap: 0.25rem; }
    .contact-link { color: #1550b0; font-weight: 600; min-height: 2.75rem; display: inline-flex; align-items: center; }
  </style>
</head>
<body>
  <div class="card">
    <div class="icon">
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="1" y1="1" x2="23" y2="23"></line>
        <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"></path>
        <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"></path>
        <path d="M10.71 5.05A16 16 0 0 1 22.58 9"></path>
        <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"></path>
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
        <line x1="12" y1="20" x2="12.01" y2="20"></line>
      </svg>
    </div>
    <h1>Vous êtes hors ligne</h1>
    <p>Aucune connexion Internet détectée. Mallouka Motors reste joignable directement par téléphone ou WhatsApp.</p>
    <button class="btn" onclick="window.location.reload()">Réessayer la connexion</button>
    <div class="contacts">
      <span>Assistance d'urgence</span>
      <a class="contact-link" href="tel:+21624270888">Atelier & Service : +216 24 270 888</a>
      <a class="contact-link" href="tel:+21644511011">Moteurs & Pièces : +216 44 511 011</a>
    </div>
  </div>
</body>
</html>
`.trim();

// 1. INSTALL
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => {
        return cache.addAll(PRECACHE_ASSETS).catch(() => undefined);
      })
      .then(() => self.skipWaiting())
  );
});

// 2. ACTIVATE — Purge old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => {
        return Promise.all(
          keys.map((key) => {
            if (!key.startsWith(CACHE_VERSION)) {
              return caches.delete(key);
            }
          })
        );
      })
      .then(() => self.clients.claim())
  );
});

// 3. FETCH
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== "GET") return;

  // In local development, bypass caching completely so hot-reload and dev builds work smoothly
  if (url.hostname === "localhost" || url.hostname === "127.0.0.1") {
    return;
  }

  // Skip cross-origin requests
  if (url.origin !== self.location.origin) {
    return;
  }

  // A. Navigation (HTML Pages): Network-first with cache fallback
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(PAGES_CACHE).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          const fallbackLocale = await caches.match("/fr");
          if (fallbackLocale) return fallbackLocale;
          return new Response(OFFLINE_HTML, {
            status: 200,
            headers: { "Content-Type": "text/html; charset=utf-8" },
          });
        })
    );
    return;
  }

  // B. Next.js Static Chunks (immutable hashed files): Cache-first
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  // C. Next.js Image Optimizer: Network-first, only cache valid 200 image responses
  if (url.pathname.startsWith("/_next/image") || url.pathname.startsWith("/assets/")) {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(IMAGES_CACHE).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          // Return standard network error response rather than poisoning with mismatched content
          return new Response(null, { status: 504, statusText: "Offline" });
        })
    );
    return;
  }

  // D. General Requests: Stale-while-revalidate
  event.respondWith(
    caches.match(request).then((cached) => {
      const fetchPromise = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached);

      return cached || fetchPromise;
    })
  );
});
