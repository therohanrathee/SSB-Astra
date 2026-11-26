"use client";

import React, { useEffect, useRef } from "react";

interface InteractiveGridBackgroundProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 60fps GPU-composited seamless interactive graph grid spanning the entire wrapped page.
 * All layers use `absolute inset-0` inside an `isolate` container so:
 *  - Grid lines remain 100% seamless from Hero through Footer without section breaks
 *  - Highlighted hover lines align pixel-for-pixel with base grid lines at any scroll position
 *  - Tracks both pointer movement and wheel/scroll updates with zero React re-renders
 */
export default function InteractiveGridBackground({
  children,
  className = "",
}: InteractiveGridBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSpotlight = () => {
      const ptr = lastPointerRef.current;
      if (!ptr) return;

      const rect = el.getBoundingClientRect();
      const x = ptr.x - rect.left;
      const y = ptr.y - rect.top;

      if (x < 0 || x > rect.width || y < 0 || y > rect.height) {
        el.style.setProperty("--grid-spotlight-opacity", "0");
        return;
      }

      el.style.setProperty("--gx", `${x}px`);
      el.style.setProperty("--gy", `${y}px`);
      el.style.setProperty("--grid-spotlight-opacity", "1");
    };

    const scheduleUpdate = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateSpotlight);
    };

    const handlePointerMove = (e: PointerEvent) => {
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
      scheduleUpdate();
    };

    const handleScroll = () => {
      if (lastPointerRef.current) {
        scheduleUpdate();
      }
    };

      const handlePointerLeave = () => {
        lastPointerRef.current = null;
        el.style.setProperty("--grid-spotlight-opacity", "0");
      };

      const resizeObserver =
        typeof ResizeObserver !== "undefined"
          ? new ResizeObserver(() => {
              if (lastPointerRef.current) scheduleUpdate();
            })
          : null;
      if (resizeObserver) resizeObserver.observe(el);

      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("scroll", handleScroll, { passive: true });
      document.addEventListener("mouseleave", handlePointerLeave, { passive: true });

      return () => {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        if (resizeObserver) resizeObserver.disconnect();
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("scroll", handleScroll);
        document.removeEventListener("mouseleave", handlePointerLeave);
      };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative isolate bg-[var(--canvas-bg)] ${className}`}
      style={
        {
          "--gx": "50%",
          "--gy": "350px",
          "--grid-spotlight-opacity": "0",
        } as React.CSSProperties
      }
    >
      {/* 1. Single Seamless Base Graph Grid across entire document */}
      <div
        className="pointer-events-none absolute inset-0 z-0 print:hidden"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--radar-grid) 1px, transparent 1px),
            linear-gradient(to bottom, var(--radar-grid) 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
        }}
      />

      {/* 2. Single Seamless Sector Lines (128px intervals) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-75 print:hidden"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--radar-grid) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, var(--radar-grid) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "128px 128px",
        }}
      />

      {/* 3. Interactive Cursor Spotlight Grid — Lights up lines & vertex nodes smoothly without overpowering text */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-200 print:hidden"
        style={{
          opacity: "calc(var(--grid-spotlight-opacity) * 0.65)",
          backgroundImage: `
            linear-gradient(to right, var(--primary-accent) 1px, transparent 1px),
            linear-gradient(to bottom, var(--primary-accent) 1px, transparent 1px),
            radial-gradient(circle 1.5px at 0 0, var(--gold-accent), transparent)
          `,
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(circle 260px at var(--gx) var(--gy), rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(circle 260px at var(--gx) var(--gy), rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 100%)",
        }}
      />

      {/* 4. Soft Interactive Cursor Glow Bloom */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-200 print:hidden"
        style={{
          opacity: "calc(var(--grid-spotlight-opacity) * 0.7)",
          background:
            "radial-gradient(circle 300px at var(--gx) var(--gy), var(--primary-glow) 0%, transparent 72%)",
        }}
      />

      {/* Foreground Content */}
      <div className="relative z-10 flex-1 flex flex-col">{children}</div>
    </div>
  );
}
