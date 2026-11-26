"use client";

import React, { useEffect, useRef } from "react";

interface InteractiveGridBackgroundProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 60fps GPU-composited interactive military coordinate graph background.
 * Uses CSS variables (--gx, --gy) + radial mask-image so moving the pointer
 * lights up nearby graph lines & sector nodes with zero React re-renders.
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

    el.addEventListener("pointermove", handlePointerMove, { passive: true });
    el.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      el.removeEventListener("pointermove", handlePointerMove);
      el.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={
        {
          "--gx": "50%",
          "--gy": "40%",
          "--grid-spotlight-opacity": "0",
        } as React.CSSProperties
      }
    >
      {/* 1. Ambient subtle radial gradient (fast CSS gradient, zero blur filter lag) */}
      <div
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 35%, var(--primary-glow), transparent 72%)",
        }}
      />

      {/* 2. Base Static Graph Grid (always clearly visible in Hero) */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-75"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--radar-grid) 1px, transparent 1px),
            linear-gradient(to bottom, var(--radar-grid) 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
        }}
      />

      {/* 3. Subtle Sector Grid (128px major grid lines) */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-45"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--radar-grid) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, var(--radar-grid) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "128px 128px",
        }}
      />

      {/* 4. Interactive Cursor Spotlight Grid — Lights up graph lines near hover */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-300"
        style={{
          opacity: "var(--grid-spotlight-opacity)",
          backgroundImage: `
            linear-gradient(to right, var(--primary-accent) 1px, transparent 1px),
            linear-gradient(to bottom, var(--primary-accent) 1px, transparent 1px),
            radial-gradient(circle at 0 0, var(--gold-accent) 1.2px, transparent 1.5px)
          `,
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(260px circle at var(--gx) var(--gy), rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.45) 45%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(260px circle at var(--gx) var(--gy), rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.45) 45%, transparent 100%)",
        }}
      />

      {/* 5. Soft Interactive Cursor Glow Bloom (no expensive filter blur) */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-300"
        style={{
          opacity: "calc(var(--grid-spotlight-opacity) * 0.55)",
          background:
            "radial-gradient(300px circle at var(--gx) var(--gy), var(--primary-glow) 0%, transparent 72%)",
        }}
      />

      {children}
    </div>
  );
}
