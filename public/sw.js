// Zambia Through History — Full-Archive Offline Service Worker
// Once synced on initial visit, all 278 HTML pages, search-index.json, CSS/JS bundles,
// and 35 WebP archival/cabinet images work 100% offline until browser cache is cleared.

const CACHE_STATIC = "zth-static-v3";
const CACHE_PAGES = "zth-pages-v3";
let syncInFlight = false;

function normalizePagePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  if (/\.[a-z0-9]+$/i.test(pathname)) return pathname;
  return pathname.endsWith("/") ? pathname : pathname + "/";
}

async function broadcast(msg) {
  const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  for (const client of clients) {
    client.postMessage(msg);
  }
}

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== CACHE_STATIC && k !== CACHE_PAGES)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

async function runFullArchiveSync(extraStaticUrls = []) {
  if (syncInFlight) return;
  syncInFlight = true;
  try {
    const manifestRes = await fetch("/offline-manifest.json", { cache: "no-cache" });
    if (!manifestRes.ok) throw new Error("Manifest unavailable");
    const manifest = await manifestRes.json();

    const pageCache = await caches.open(CACHE_PAGES);
    const staticCache = await caches.open(CACHE_STATIC);
    await staticCache.put("/offline-manifest.json", new Response(JSON.stringify(manifest), {
      headers: { "Content-Type": "application/json" },
    }));

    const pageUrls = manifest.pages || [];
    const assetUrls = Array.from(new Set([...(manifest.assets || []), ...extraStaticUrls]));

    // Determine which items are not yet in CacheStorage
    const missingPages = [];
    for (const u of pageUrls) {
      const hit = await pageCache.match(u);
      if (!hit) missingPages.push(u);
    }

    const missingAssets = [];
    for (const u of assetUrls) {
      const targetCache = u === "/search-index.json" ? pageCache : staticCache;
      const hit = await targetCache.match(u);
      if (!hit) missingAssets.push(u);
    }

    const total = pageUrls.length + assetUrls.length;
    let done = total - (missingPages.length + missingAssets.length);

    await broadcast({
      type: "ZTH_SYNC_PROGRESS",
      done,
      total,
      complete: missingPages.length === 0 && missingAssets.length === 0,
      version: manifest.version,
      totalPages: pageUrls.length,
    });

    const BATCH = 6;

    // 1. Cache static bundles, search index & WebP images first
    for (let i = 0; i < missingAssets.length; i += BATCH) {
      const slice = missingAssets.slice(i, i + BATCH);
      await Promise.all(
        slice.map(async (u) => {
          try {
            const res = await fetch(u);
            if (res && res.ok) {
              const targetCache = u === "/search-index.json" ? pageCache : staticCache;
              await targetCache.put(u, res);
            }
          } catch {
            // Ignore transient single-file drop; remaining archive continues
          } finally {
            done += 1;
          }
        })
      );
      await broadcast({
        type: "ZTH_SYNC_PROGRESS",
        done,
        total,
        complete: false,
        version: manifest.version,
        totalPages: pageUrls.length,
      });
    }

    // 2. Cache all pre-rendered HTML pages under canonical trailing-slash URLs,
    // and harvest any route-specific /_next/static/*.js or *.css chunk URLs from key interactive routes
    const KEY_INTERACTIVE_ROUTES = new Set([
      "/",
      "/search/",
      "/tribes/",
      "/tribes/lozi/",
      "/tribes/ceremonies/",
      "/tribes/societies/",
      "/historical-places/",
      "/timeline/governments/08-hichilema/",
    ]);
    const discoveredBundles = new Set();

    for (let i = 0; i < missingPages.length; i += BATCH) {
      const slice = missingPages.slice(i, i + BATCH);
      await Promise.all(
        slice.map(async (u) => {
          try {
            const res = await fetch(u);
            if (res && res.ok) {
              const canon = normalizePagePath(u);
              if (KEY_INTERACTIVE_ROUTES.has(canon)) {
                const copyForScan = res.clone();
                const html = await copyForScan.text();
                const matches = html.match(/\/_next\/static\/[^"'\\\s<>)]+\.(?:js|css)/g) || [];
                for (const m of matches) discoveredBundles.add(m);
              }
              await pageCache.put(canon, res);
            }
          } catch {
            // Ignore transient single-file drop
          } finally {
            done += 1;
          }
        })
      );
      await broadcast({
        type: "ZTH_SYNC_PROGRESS",
        done,
        total,
        complete: false,
        version: manifest.version,
        totalPages: pageUrls.length,
      });
    }

    // 3. Cache any newly discovered route-specific JS/CSS chunks so Search & filters hydrate 100% offline
    const extraBundles = [];
    for (const b of discoveredBundles) {
      const hit = await staticCache.match(b);
      if (!hit) extraBundles.push(b);
    }
    if (extraBundles.length > 0) {
      await Promise.all(
        extraBundles.map(async (b) => {
          try {
            const res = await fetch(b);
            if (res && res.ok) await staticCache.put(b, res);
          } catch {}
        })
      );
    }

    await broadcast({
      type: "ZTH_SYNC_PROGRESS",
      done: total,
      total,
      complete: true,
      version: manifest.version,
      totalPages: pageUrls.length,
    });
  } catch {
    await broadcast({ type: "ZTH_SYNC_ERROR" });
  } finally {
    syncInFlight = false;
  }
}

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "ZTH_SYNC_OFFLINE") {
    event.waitUntil(runFullArchiveSync(data.extraAssets || []));
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes("webpack-hmr")) return;

  const isRsc = req.headers.get("RSC") === "1" || url.searchParams.has("_rsc");

  // 1. Next.js RSC client-navigation flights:
  // When offline and no exact RSC flight is cached, return Response.error() so Next.js Router
  // immediately falls back to a native browser HTML navigation (`req.mode === "navigate"`),
  // which hits our pre-cached HTML pages cleanly!
  if (isRsc) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_PAGES).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(async () => {
          const hit = await caches.match(req);
          return hit || Response.error();
        })
    );
    return;
  }

  // 2. Cache-First for immutable static JS/CSS chunks, WebP images & manifest
  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/images/") ||
    url.pathname === "/manifest.webmanifest"
  ) {
    event.respondWith(
      caches.open(CACHE_STATIC).then(async (cache) => {
        const hit = await cache.match(url.pathname);
        if (hit) return hit;
        const res = await fetch(req);
        if (res && res.ok) {
          cache.put(url.pathname, res.clone());
        }
        return res;
      })
    );
    return;
  }

  // 3. JSON data endpoints (/search-index.json, /offline-manifest.json)
  if (url.pathname.endsWith(".json")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            const target = url.pathname === "/offline-manifest.json" ? CACHE_STATIC : CACHE_PAGES;
            caches.open(target).then((c) => c.put(url.pathname, copy));
          }
          return res;
        })
        .catch(async () => {
          const hit = (await caches.match(url.pathname)) || (await caches.match(req));
          return hit || Response.error();
        })
    );
    return;
  }

  // 4. HTML Page Navigations: Network with 4.5s timeout -> Canonical Cached HTML Page
  const canonicalPath = normalizePagePath(url.pathname);
  event.respondWith(
    (async () => {
      const pageCache = await caches.open(CACHE_PAGES);
      const cachedPage = await pageCache.match(canonicalPath);

      try {
        const controller = new AbortController();
        const timer = cachedPage ? setTimeout(() => controller.abort(), 4500) : null;
        const res = await fetch(req, { signal: controller.signal });
        if (timer) clearTimeout(timer);
        if (res && res.ok) {
          pageCache.put(canonicalPath, res.clone());
        }
        return res;
      } catch {
        if (cachedPage) return cachedPage;
        const fallbackHome = await pageCache.match("/");
        return fallbackHome || Response.error();
      }
    })()
  );
});
