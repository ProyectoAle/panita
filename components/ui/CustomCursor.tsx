"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setIsEnabled(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isEnabled) return;

    let rafId = 0;
    let lastX = 0;
    let lastY = 0;
    let lastCheck = 0;

    const onMove = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;

      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (cursorRef.current) {
          cursorRef.current.style.left = `${lastX}px`;
          cursorRef.current.style.top = `${lastY}px`;
        }

        const now = performance.now();
        if (now - lastCheck > 80) {
          lastCheck = now;
          const el = document.elementFromPoint(lastX, lastY) as HTMLElement | null;
          if (el) {
            const interactive =
              el.closest("a, button, [role='button'], input, textarea, select") !== null;
            setIsActive(interactive);
          }
        }
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isEnabled]);

  if (!isEnabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`custom-cursor ${isActive ? "active" : ""}`}
    />
  );
}
