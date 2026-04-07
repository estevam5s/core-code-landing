"use client";

import { useEffect, useRef } from "react";

/**
 * Global site-wide visual effects:
 * 1. Mouse-following gradient orb (subtle ambient light)
 * 2. Click ripple effect (orange pulse on every click)
 */
export function SiteEffects() {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const orb = orbRef.current;
    if (!orb) return;

    // Mouse-following gradient orb
    function onMouseMove(e: MouseEvent) {
      if (!orb) return;
      orb.style.left = `${e.clientX - 192}px`;
      orb.style.top = `${e.clientY - 192}px`;
      orb.style.opacity = "1";
    }
    function onMouseLeave() {
      if (!orb) return;
      orb.style.opacity = "0";
    }

    // Click ripple
    function onDocClick(e: MouseEvent) {
      const ripple = document.createElement("div");
      ripple.className = "click-ripple";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 850);
    }

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("click", onDocClick);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("click", onDocClick);
    };
  }, []);

  return (
    <div
      ref={orbRef}
      aria-hidden="true"
      className="fixed pointer-events-none w-96 h-96 rounded-full blur-3xl transition-[left,top] duration-500 ease-out opacity-0 z-0"
      style={{
        background:
          "radial-gradient(circle, rgba(232,149,90,0.055) 0%, transparent 70%)",
      }}
    />
  );
}
