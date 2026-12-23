"use client";

import { useEffect } from "react";

// Tells the button or tile under the cursor where the cursor is.
// globals.css uses these values for the moving light and the tilt.
export default function PointerReact() {
  useEffect(() => {
    function onMove(e) {
      const el = e.target.closest?.(".btn, .tile");
      if (!el) return;
      const box = el.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width;
      const y = (e.clientY - box.top) / box.height;
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
      el.style.setProperty("--rx", `${(0.5 - y) * 5}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * 5}deg`);
    }
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
