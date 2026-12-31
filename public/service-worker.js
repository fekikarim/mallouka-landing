/**
 * Mallouka Motors service worker (v5)
 * Saves the home and offline pages of each language with the files they need,
 * so both open complete without a connection.
 */

const CACHE_VERSION = "mallouka-v5";
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const PAGES_CACHE = `${CACHE_VERSION}-pages`;
const IMAGES_CACHE = `${CACHE_VERSION}-images`;

const LOCALES = ["fr", "en", "ar"];
const SAVED_PAGES = LOCALES.flatMap((locale) => [`/${locale}`, `/${locale}/offline`]);
const SAVED_FILES = [
  "/manifest.json",
  "/icon.png",
  "/icon-192.png",
  "/favicon.ico",
  "/assets/logo/mallouka-motors-logo-cropped.webp",
];

const savePage = async (path) => {
  const response = await fetch(path, { cache: "reload" });
  if (!response.ok || response.redirected) throw new Error(`Could not save ${path}`);
  const html = await response.clone().text();
  const cache = await caches.open(PAGES_CACHE);
  await cache.put(path, response);
  return html.match(/\/_next\/static\/[^"'\\\s)]+/g) || [];
};

// 1. INSTALL. If a page or file cannot be saved, the browser tries again later.
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const files = (await Promise.all(SAVED_PAGES.map(savePage))).flat();
      const cache = await caches.open(STATIC_CACHE);
      await cache.addAll([...new Set([...SAVED_FILES, ...files])]);
      await self.skipWaiting();
    })()
  );
});

// 2. ACTIVATE: remove the caches of earlier versions
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => !key.startsWith(CACHE_VERSION)).map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

const offlineResponse = async (request, url) => {
  const saved = await caches.match(request, { ignoreVary: true });
  if (saved) return saved;

  if (url.pathname === "/") {
    const language = (self.navigator.language || "").slice(0, 2);
    return Response.redirect(`/${LOCALES.includes(language) ? language : "fr"}`);
  }

  const folder = url.pathname.split("/")[1];
  const locale = LOCALES.includes(folder) ? folder : "fr";
  const page = await caches.match(`/${locale}/offline`, { ignoreVary: true });
  return page || Response.error();
};

// 3. FETCH
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== "GET") return;

  // In local development, bypass caching so that rebuilt files show up
  if (url.hostname === "localhost" || url.hostname === "127.0.0.1") return;

  if (url.origin !== self.location.origin) return;

  // A. Pages: network first, then the saved copy, then the offline page
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.status === 200 && !response.redirected) {
            const clone = response.clone();
            caches.open(PAGES_CACHE).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => offlineResponse(request, url))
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
