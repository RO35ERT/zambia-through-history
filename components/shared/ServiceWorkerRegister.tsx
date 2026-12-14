"use client";

import { useCallback, useEffect, useState } from "react";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

function isMetered2G(): boolean {
  if (typeof navigator === "undefined") return false;
  const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  return conn.effectiveType === "slow-2g" || conn.effectiveType === "2g";
}

function collectLoadedStaticBundles(): string[] {
  if (typeof document === "undefined") return [];
  const urls = new Set<string>();
  document.querySelectorAll<HTMLScriptElement>('script[src*="/_next/static/"]').forEach((s) => {
    try {
      urls.add(new URL(s.src).pathname);
    } catch {}
  });
  document.querySelectorAll<HTMLLinkElement>('link[href*="/_next/static/"]').forEach((l) => {
    try {
      urls.add(new URL(l.href).pathname);
    } catch {}
  });
  return Array.from(urls);
}

const STORAGE_KEY = "zth-offline-version";
const CURRENT_VERSION = "zth-2025-ed-v2";

export function OfflineArchiveStatus() {
  const [status, setStatus] = useState<"idle" | "syncing" | "ready" | "offline" | "offer2g">("idle");
  const [pct, setPct] = useState<number>(0);
  const [pageCount, setPageCount] = useState<number>(278);

  const triggerSync = useCallback(async () => {
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
    try {
      setStatus("syncing");
      const reg = await navigator.serviceWorker.ready;
      const worker = reg.active || navigator.serviceWorker.controller;
      worker?.postMessage({
        type: "ZTH_SYNC_OFFLINE",
        extraAssets: collectLoadedStaticBundles(),
      });
    } catch {
      setStatus("idle");
    }
  }, []);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

    const onOnlineChange = () => {
      if (!navigator.onLine) {
        setStatus("offline");
      }
    };
    window.addEventListener("offline", onOnlineChange);
    window.addEventListener("online", onOnlineChange);

    const onSwMessage = (event: MessageEvent) => {
      const data = event.data || {};
      if (data.type === "ZTH_SYNC_PROGRESS") {
        if (typeof data.totalPages === "number") setPageCount(data.totalPages);
        const progress = data.total > 0 ? Math.min(100, Math.round((data.done / data.total) * 100)) : 0;
        setPct(progress);
        if (data.complete) {
          try {
            localStorage.setItem(STORAGE_KEY, data.version || CURRENT_VERSION);
          } catch {}
          setStatus(navigator.onLine ? "ready" : "offline");
        } else {
          setStatus("syncing");
        }
      }
    };
    navigator.serviceWorker.addEventListener("message", onSwMessage);

    let timer: ReturnType<typeof setTimeout> | null = null;

    const init = async () => {
      try {
        await navigator.serviceWorker.register("/sw.js");
        // Verify if CacheStorage actually still holds the pages (survives until user clears browser cache)
        const hasCache = "caches" in window && (await caches.has("zth-pages-v2"));
        const savedVersion = localStorage.getItem(STORAGE_KEY);

        if (!navigator.onLine) {
          setStatus("offline");
          return;
        }

        if (hasCache && savedVersion === CURRENT_VERSION) {
          // Ensure current page's JS/CSS chunks are also tucked into static cache
          const reg = await navigator.serviceWorker.ready;
          const bundles = collectLoadedStaticBundles();
          if (bundles.length && "caches" in window) {
            const sc = await caches.open("zth-static-v2");
            bundles.forEach((b) => {
              sc.match(b).then((h) => {
                if (!h) return sc.add(b).catch(() => {});
              });
            });
          }
          void reg;
          setStatus("ready");
          return;
        }

        if (isMetered2G()) {
          setStatus("offer2g");
        } else {
          // Automatically cache the entire 278-page archive quietly in the background on first visit!
          await triggerSync();
        }
      } catch {
        // Ignore SW errors in restricted private browsing modes
      }
    };

    if (document.readyState === "complete") {
      timer = setTimeout(init, 1200);
    } else {
      window.addEventListener("load", () => {
        timer = setTimeout(init, 1200);
      }, { once: true });
    }

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("offline", onOnlineChange);
      window.removeEventListener("online", onOnlineChange);
      navigator.serviceWorker.removeEventListener("message", onSwMessage);
    };
  }, [triggerSync]);

  if (status === "ready") {
    return (
      <span className="catalog-ref text-[10px] text-[#2f5d2f]" title="All archive pages, search index, and photos are stored in your browser cache for offline reading.">
        &#10003; Offline Ready ({pageCount} pages saved)
      </span>
    );
  }
  if (status === "syncing") {
    return (
      <span className="catalog-ref text-[10px] text-[var(--rust)]" aria-live="polite">
        Saving offline archive ({pct}%)&hellip;
      </span>
    );
  }
  if (status === "offline") {
    return (
      <span className="catalog-ref text-[10px] font-bold text-[var(--rust)]">
        Offline Mode &middot; Reading from local cache
      </span>
    );
  }
  if (status === "offer2g") {
    return (
      <button
        type="button"
        onClick={triggerSync}
        className="catalog-ref cursor-pointer border border-[var(--rule)] bg-[var(--paper)] px-2 py-0.5 text-[10px] text-[var(--rust)] hover:border-[var(--rust)]"
      >
        Save full site offline (~3.8 MB)
      </button>
    );
  }
  return (
    <span className="catalog-ref text-[10px] opacity-80">
      First Edition &middot; Prehistory to 31 Dec 2025
    </span>
  );
}
