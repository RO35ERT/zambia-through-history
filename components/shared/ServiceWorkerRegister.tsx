"use client";

import { useEffect } from "react";

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (
      process.env.NODE_ENV === "production" &&
      typeof window !== "undefined" &&
      "serviceWorker" in navigator
    ) {
      // Defer registration until idle/load so initial 2G page load has 100% bandwidth priority
      const register = () => {
        navigator.serviceWorker.register("/sw.js").catch(() => {});
      };
      if (document.readyState === "complete") {
        setTimeout(register, 1500);
      } else {
        window.addEventListener("load", () => setTimeout(register, 1500), { once: true });
      }
    }
  }, []);

  return null;
}
