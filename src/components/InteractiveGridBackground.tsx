"use client";

import React, { useEffect, useRef } from "react";

interface InteractiveGridBackgroundProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 60fps GPU-composited interactive military coordinate graph background.
 * Uses `isolate` + explicit z-0 layers behind z-10 children so parent canvas background
 * never paints over the grid, and tracks cursor via CSS variables (--gx, --gy) with
 * zero React re-renders.
 */
export default function InteractiveGridBackground({
  children,
  className = "",
}: InteractiveGridBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const isInside =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top - 64 &&
          e.clientY <= rect.bottom;

        if (!isInside) {
          el.style.setProperty("--grid-spotlight-opacity", "0");
          return;
        }

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.setProperty("--gx", `${x}px`);
        el.style.setProperty("--gy", `${y}px`);
        el.style.setProperty("--grid-spotlight-opacity", "1");
      });
    };

    const handlePointerLeave = () => {
      el.style.setProperty("--grid-spotlight-opacity", "0");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave, { passive: true });

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative isolate overflow-hidden bg-[var(--canvas-bg)] ${className}`}
      style={
        {
          "--gx": "50%",
          "--gy": "45%",
          "--grid-spotlight-opacity": "0",
        } as React.CSSProperties
      }
    >
      {/* 1. Base Static Graph Grid (z-0 sits above parent bg-[var(--canvas-bg)], below z-10 content) */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--radar-grid) 1px, transparent 1px),
            linear-gradient(to bottom, var(--radar-grid) 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
        }}
      />

      {/* 2. Major Sector Lines (128px intervals) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-75"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--radar-grid) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, var(--radar-grid) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "128px 128px",
        }}
      />

      {/* 3. Static Ambient Top Radial Wash */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 35%, var(--primary-glow), transparent 72%)",
        }}
      />

      {/* 4. Interactive Cursor Spotlight Grid — Lights up bright graph lines & nodes on hover */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-200"
        style={{
          opacity: "var(--grid-spotlight-opacity)",
          backgroundImage: `
            linear-gradient(to right, color-mix(in srgb, var(--primary-accent) 75%, white) 1px, transparent 1px),
            linear-gradient(to bottom, color-mix(in srgb, var(--primary-accent) 75%, white) 1px, transparent 1px),
            radial-gradient(circle 1.5px at 0 0, var(--gold-accent), transparent)
          `,
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(circle 280px at var(--gx) var(--gy), rgba(0,0,0,1) 0%, rgba(0,0,0,0.55) 45%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(circle 280px at var(--gx) var(--gy), rgba(0,0,0,1) 0%, rgba(0,0,0,0.55) 45%, transparent 100%)",
        }}
      />

      {/* 5. Soft Interactive Cursor Glow Bloom */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-200"
        style={{
          opacity: "var(--grid-spotlight-opacity)",
          background:
            "radial-gradient(circle 320px at var(--gx) var(--gy), var(--primary-glow) 0%, transparent 72%)",
        }}
      />

      {/* Foreground Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
