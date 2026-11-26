"use client";

/**
 * High-speed eased smooth scrolling (~320ms) for anchor sections,
 * aligning section headings cleanly just beneath the 61px fixed header.
 */
export function smoothScrollToId(id: string, headerOffset: number = 72) {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id.replace(/^#/, ""));
  if (!el) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targetY = el.getBoundingClientRect().top + window.scrollY - headerOffset;

  if (prefersReduced) {
    window.scrollTo(0, targetY);
    return;
  }

  const startY = window.scrollY;
  const delta = targetY - startY;
  if (Math.abs(delta) < 2) return;

  const duration = Math.min(380, Math.max(200, Math.abs(delta) * 0.14));
  const startTime = performance.now();

  const step = (now: number) => {
    const elapsed = now - startTime;
    const t = Math.min(1, elapsed / duration);
    // Cubic ease-out
    const eased = 1 - Math.pow(1 - t, 3);
    window.scrollTo(0, startY + delta * eased);
    if (t < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
}
