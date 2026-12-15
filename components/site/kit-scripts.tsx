"use client";

import { useEffect } from "react";

/**
 * loads the design kit's module scripts (public/assets) once react has
 * hydrated the page. the kit rewires the nav, starts the ui loops, the
 * diagrams, the hero ground and the moments by changing the dom; doing that
 * after hydration keeps react's server markup and the kit from fighting.
 */
const KIT = [
  "/assets/system.js",
  "/assets/motion/motion.js",
  "/assets/layout/layout.js",
  "/assets/diagrams/mount.js",
];

declare global {
  interface Window {
    __ramyaKit?: boolean;
  }
}

export function KitScripts() {
  useEffect(() => {
    if (window.__ramyaKit) return;
    window.__ramyaKit = true;
    for (const src of KIT) {
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
