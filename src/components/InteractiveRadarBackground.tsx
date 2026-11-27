"use client";

import React, { useEffect, useRef } from "react";

interface InteractiveRadarBackgroundProps {
  children: React.ReactNode;
  className?: string;
}

interface RadarBlip {
  angle: number;
  worldR: number; // Distance in world pixels (shrinks smoothly as scroll zooms out)
  kind: "primary" | "amber" | "red";
}

interface PingWave {
  x: number;
  y: number;
  startTime: number;
  durationMs: number;
  maxRadius: number;
  rgb?: string;
}

// World-space contacts spanning inner zoomed-in view through outer zoomed-out ranges
const RADAR_BLIPS: RadarBlip[] = [
  // Inner range (visible right away when zoomed in near Hero / top of page)
  { angle: -0.44, worldR: 185, kind: "red" },
  { angle: 0.62, worldR: 145, kind: "primary" },
  { angle: 2.28, worldR: 215, kind: "amber" },
  { angle: 3.68, worldR: 175, kind: "primary" },
  { angle: 4.86, worldR: 295, kind: "amber" },
  // Mid range (drifting inward smoothly as scrolling begins zooming out)
  { angle: 1.34, worldR: 460, kind: "primary" },
  { angle: 2.74, worldR: 560, kind: "red" },
  { angle: 5.52, worldR: 495, kind: "primary" },
  { angle: 0.14, worldR: 680, kind: "amber" },
  // Deep range (emerging from outside screen edges as page zooms further out)
  { angle: 4.12, worldR: 980, kind: "red" },
  { angle: 1.92, worldR: 880, kind: "primary" },
  { angle: 3.18, worldR: 1180, kind: "amber" },
  { angle: 5.92, worldR: 1320, kind: "primary" },
  { angle: 0.94, worldR: 1580, kind: "primary" },
];

const TAU = Math.PI * 2;
const WORLD_RING_STEP = 96;

const COMPASS_LABELS: Array<{ deg: number; text: string }> = [
  { deg: 0, text: "090" },
  { deg: 90, text: "180" },
  { deg: 180, text: "270" },
  { deg: 270, text: "000" },
];

interface ThemePalette {
  ringRgb: string;
  brightRgb: string;
  amberRgb: string;
  redRgb: string;
  isDark: boolean;
}

function getThemePalette(): ThemePalette {
  const isDark =
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : true;

  if (isDark) {
    return {
      isDark: true,
      ringRgb: "101, 163, 13",
      brightRgb: "132, 204, 22",
      amberRgb: "234, 179, 8",
      redRgb: "239, 68, 68",
    };
  }

  return {
    isDark: false,
    ringRgb: "2, 132, 199",
    brightRgb: "14, 165, 233",
    amberRgb: "217, 119, 6",
    redRgb: "220, 38, 38",
  };
}

/**
 * High-DPI 60fps Canvas PPI Military Radar background spanning every route.
 * - Initially zoomed in with wide concentric range rings, zooming continuously out on scroll
 *   so existing rings contract inward while outer rings and blips glide into view.
 * - Includes phosphor green/blue, amber yellow, and red threat contacts.
 * - Supports interactive polar hover highlights, range-lock arc, bearing vector, and ping ripples.
 */
export default function InteractiveRadarBackground({
  children,
  className = "",
}: InteractiveRadarBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    let palette = getThemePalette();

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      alpha: 0,
    };

    const pings: PingWave[] = [];
    let lastHoverPingAt = 0;

    const computeTargetZoom = () => {
      if (maxScroll < 80) {
        return 1.25;
      }
      const startZoom = maxScroll >= 1100 ? 2.25 : 1.75;
      const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const depthFactor = Math.min(1, maxScroll / 2600);
      const endZoom = Math.max(0.28, 1.32 - depthFactor * 1.04);
      return startZoom * Math.pow(endZoom / startZoom, scrollRatio);
    };

    let smoothZoom = computeTargetZoom();

    const updateBounds = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      maxScroll = Math.max(0, document.documentElement.scrollHeight - height);
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateBounds();

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerDown = (e: PointerEvent) => {
      const now = performance.now();
      pings.push({
        x: e.clientX,
        y: e.clientY,
        startTime: now,
        durationMs: 900,
        maxRadius: 155,
      });
      if (pings.length > 7) pings.shift();
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const themeObserver = new MutationObserver(() => {
      palette = getThemePalette();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const docResizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
          })
        : null;
    if (docResizeObserver && document.body) {
      docResizeObserver.observe(document.body);
    }

    window.addEventListener("resize", updateBounds, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave, { passive: true });

    let startTime = performance.now();

    const drawFrame = (now: number) => {
      if (document.visibilityState === "hidden") {
        startTime = now;
        rafId = requestAnimationFrame(drawFrame);
        return;
      }

      const elapsedSec = (now - startTime) / 1000;
      const sweepAngle = prefersReducedMotion ? -0.65 : (elapsedSec * 0.42 - Math.PI / 2) % TAU;

      // Smooth scroll-linked radar zoom damping
      const targetZoom = computeTargetZoom();
      smoothZoom += (targetZoom - smoothZoom) * 0.16;
      if (Math.abs(targetZoom - smoothZoom) < 0.001) {
        smoothZoom = targetZoom;
      }

      // Smooth hover spotlight fade
      const targetHover = pointer.active ? 1 : 0;
      pointer.alpha += (targetHover - pointer.alpha) * 0.14;
      if (Math.abs(targetHover - pointer.alpha) < 0.005) {
        pointer.alpha = targetHover;
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.47;
      const maxRadius = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) + 48;
      const currentRingStep = WORLD_RING_STEP * smoothZoom;
      const compassR = Math.round(Math.min(width, height) * 0.43);

      const { ringRgb, brightRgb, amberRgb, redRgb, isDark } = palette;
      const majorAlpha = isDark ? 0.21 : 0.155;
      const minorAlpha = isDark ? 0.125 : 0.095;
      const spokeAlpha = isDark ? 0.1 : 0.078;
      const cardinalAlpha = isDark ? 0.165 : 0.125;
      const sweepAlpha = isDark ? 0.09 : 0.068;
      const beamAlpha = isDark ? 0.36 : 0.28;

      // 1. Concentric Zooming Range Rings (world-locked radii shrink inward smoothly on scroll)
      const minVisibleRing = Math.max(1, Math.ceil(16 / currentRingStep));
      const maxVisibleRing = Math.ceil(maxRadius / currentRingStep);

      for (let k = minVisibleRing; k <= maxVisibleRing; k++) {
        const r = k * currentRingStep;
        const isMajor = k % 2 === 0;
        // Fade gently if ring is tiny near inner core
        const coreFade = Math.min(1, (r - 14) / 20);
        const alpha = (isMajor ? majorAlpha : minorAlpha) * coreFade;
        if (alpha <= 0.005) continue;

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, TAU);
        if (!isMajor) {
          ctx.setLineDash([4, 7]);
        }
        ctx.lineWidth = isMajor ? 1.15 : 1.0;
        ctx.strokeStyle = `rgba(${ringRgb}, ${alpha})`;
        ctx.stroke();
        ctx.restore();
      }

      // 2. Origin Center Reticle (fixed HD scope anchor)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, TAU);
      ctx.setLineDash([2, 4]);
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = `rgba(${ringRgb}, ${majorAlpha * 1.3})`;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, TAU);
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = `rgba(${brightRgb}, ${majorAlpha * 1.6})`;
      ctx.stroke();
      ctx.restore();

      // 3. Azimuth Bearing Spokes (every 30 deg)
      for (let deg = 0; deg < 360; deg += 30) {
        const rad = (deg * Math.PI) / 180;
        const isCardinal = deg % 90 === 0;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(rad) * 24, cy + Math.sin(rad) * 24);
        ctx.lineTo(cx + Math.cos(rad) * maxRadius, cy + Math.sin(rad) * maxRadius);
        if (isCardinal) {
          ctx.setLineDash([6, 7]);
        }
        ctx.lineWidth = isCardinal ? 1.1 : 1.0;
        ctx.strokeStyle = `rgba(${ringRgb}, ${isCardinal ? cardinalAlpha : spokeAlpha})`;
        ctx.stroke();
        ctx.restore();
      }

      // 4. Outer Compass Instrument Bezel Ring & Crisp Ticks
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, compassR, 0, TAU);
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = `rgba(${ringRgb}, ${isDark ? 0.16 : 0.12})`;
      ctx.stroke();

      for (let deg = 0; deg < 360; deg += 5) {
        const rad = (deg * Math.PI) / 180;
        const isMajorTick = deg % 30 === 0;
        const isMedTick = deg % 15 === 0;
        const tickLen = isMajorTick ? 11 : isMedTick ? 6.5 : 3.5;
        ctx.beginPath();
        ctx.moveTo(
          cx + Math.cos(rad) * (compassR - tickLen),
          cy + Math.sin(rad) * (compassR - tickLen)
        );
        ctx.lineTo(cx + Math.cos(rad) * compassR, cy + Math.sin(rad) * compassR);
        ctx.lineWidth = isMajorTick ? 1.3 : 1.0;
        ctx.strokeStyle = `rgba(${brightRgb}, ${isMajorTick ? 0.3 : isMedTick ? 0.2 : 0.12})`;
        ctx.stroke();
      }

      ctx.font = "600 10px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = `rgba(${brightRgb}, ${isDark ? 0.42 : 0.34})`;
      COMPASS_LABELS.forEach(({ deg, text }) => {
        const rad = (deg * Math.PI) / 180;
        const labelR = compassR + 16;
        ctx.fillText(text, cx + Math.cos(rad) * labelR, cy + Math.sin(rad) * labelR);
      });
      ctx.restore();

      // 5. Calm Continuous Phosphor Radar Sweep Beam
      if (!prefersReducedMotion) {
        const trailSpan = 0.88;
        const sweepStart = sweepAngle - trailSpan;
        ctx.save();
        if (typeof ctx.createConicGradient === "function") {
          const conic = ctx.createConicGradient(sweepStart, cx, cy);
          conic.addColorStop(0, `rgba(${brightRgb}, 0)`);
          conic.addColorStop(trailSpan / TAU, `rgba(${brightRgb}, ${sweepAlpha})`);
          conic.addColorStop(1, `rgba(${brightRgb}, 0)`);
          ctx.fillStyle = conic;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, maxRadius, sweepStart, sweepAngle);
          ctx.closePath();
          ctx.fill();
        }

        const beamGrad = ctx.createLinearGradient(
          cx,
          cy,
          cx + Math.cos(sweepAngle) * maxRadius,
          cy + Math.sin(sweepAngle) * maxRadius
        );
        beamGrad.addColorStop(0, `rgba(${brightRgb}, ${beamAlpha * 0.45})`);
        beamGrad.addColorStop(0.55, `rgba(${brightRgb}, ${beamAlpha})`);
        beamGrad.addColorStop(1, `rgba(${brightRgb}, 0.04)`);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(
          cx + Math.cos(sweepAngle) * maxRadius,
          cy + Math.sin(sweepAngle) * maxRadius
        );
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = beamGrad;
        ctx.stroke();
        ctx.restore();
      }

      // 6. Interactive Cursor Hover Polar Spotlight, Orbital Ring Lock & Bearing Line
      const curR = Math.hypot(pointer.x - cx, pointer.y - cy);
      const curTheta = Math.atan2(pointer.y - cy, pointer.x - cx);

      if (pointer.alpha > 0.01) {
        const hAlpha = pointer.alpha;
        const glowRadius = 240;

        ctx.save();
        const strokeGlow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          glowRadius
        );
        strokeGlow.addColorStop(0, `rgba(${brightRgb}, ${(isDark ? 0.6 : 0.45) * hAlpha})`);
        strokeGlow.addColorStop(0.45, `rgba(${brightRgb}, ${(isDark ? 0.28 : 0.2) * hAlpha})`);
        strokeGlow.addColorStop(1, `rgba(${brightRgb}, 0)`);
        ctx.strokeStyle = strokeGlow;

        const minHoverRing = Math.max(minVisibleRing, Math.floor((curR - glowRadius) / currentRingStep));
        const maxHoverRing = Math.ceil((curR + glowRadius) / currentRingStep);
        for (let k = minHoverRing; k <= maxHoverRing; k++) {
          const r = k * currentRingStep;
          if (r < 14) continue;
          const isMajor = k % 2 === 0;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, TAU);
          ctx.setLineDash(isMajor ? [] : [4, 7]);
          ctx.lineWidth = isMajor ? 1.6 : 1.2;
          ctx.stroke();
        }

        // Also light up bezel ring & spokes inside cursor glow
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(cx, cy, compassR, 0, TAU);
        ctx.lineWidth = 1.5;
        ctx.stroke();

        for (let deg = 0; deg < 360; deg += 30) {
          const rad = (deg * Math.PI) / 180;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(rad) * 24, cy + Math.sin(rad) * 24);
          ctx.lineTo(cx + Math.cos(rad) * maxRadius, cy + Math.sin(rad) * maxRadius);
          ctx.lineWidth = 1.35;
          ctx.stroke();
        }
        ctx.restore();

        // Ambient glow bloom
        ctx.save();
        const bloom = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 240);
        bloom.addColorStop(0, `rgba(${brightRgb}, ${(isDark ? 0.11 : 0.085) * hAlpha})`);
        bloom.addColorStop(0.6, `rgba(${ringRgb}, ${(isDark ? 0.045 : 0.03) * hAlpha})`);
        bloom.addColorStop(1, `rgba(${ringRgb}, 0)`);
        ctx.fillStyle = bloom;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 240, 0, TAU);
        ctx.fill();
        ctx.restore();

        // Orbital range-lock arc + bearing vector
        if (curR > 26) {
          const arcSpan = Math.min(0.62, 160 / Math.max(curR, 80));
          const arcStart = curTheta - arcSpan;
          const arcEnd = curTheta + arcSpan;
          const pStart = {
            x: cx + Math.cos(arcStart) * curR,
            y: cy + Math.sin(arcStart) * curR,
          };
          const pEnd = {
            x: cx + Math.cos(arcEnd) * curR,
            y: cy + Math.sin(arcEnd) * curR,
          };
          const arcGrad = ctx.createLinearGradient(pStart.x, pStart.y, pEnd.x, pEnd.y);
          arcGrad.addColorStop(0, `rgba(${brightRgb}, 0)`);
          arcGrad.addColorStop(0.5, `rgba(${brightRgb}, ${(isDark ? 0.62 : 0.48) * hAlpha})`);
          arcGrad.addColorStop(1, `rgba(${brightRgb}, 0)`);

          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, curR, arcStart, arcEnd);
          ctx.lineWidth = 1.75;
          ctx.strokeStyle = arcGrad;
          ctx.stroke();

          const rayGrad = ctx.createLinearGradient(cx, cy, pointer.x, pointer.y);
          rayGrad.addColorStop(0, `rgba(${ringRgb}, ${0.03 * hAlpha})`);
          rayGrad.addColorStop(0.7, `rgba(${brightRgb}, ${(isDark ? 0.18 : 0.14) * hAlpha})`);
          rayGrad.addColorStop(1, `rgba(${brightRgb}, ${(isDark ? 0.4 : 0.3) * hAlpha})`);
          ctx.beginPath();
          ctx.setLineDash([4, 6]);
          ctx.moveTo(cx, cy);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.lineWidth = 1.1;
          ctx.strokeStyle = rayGrad;
          ctx.stroke();
          ctx.restore();
        }
      }

      // 7. World-Space Phosphor Targets (Green/Blue, Amber Yellow, and Red Contacts)
      RADAR_BLIPS.forEach((blip) => {
        const br = blip.worldR * smoothZoom;
        if (br < 22 || br > maxRadius + 24) return;

        const bx = cx + Math.cos(blip.angle) * br;
        const by = cy + Math.sin(blip.angle) * br;
        const rgb =
          blip.kind === "red"
            ? redRgb
            : blip.kind === "amber"
              ? amberRgb
              : brightRgb;

        const angularLag = ((sweepAngle - blip.angle) % TAU + TAU) % TAU;
        const sweepWake = prefersReducedMotion ? 0.3 : Math.max(0, 1 - angularLag / 2.0);
        const sweepGlow = sweepWake * sweepWake * 0.72;

        const distCursor = Math.hypot(pointer.x - bx, pointer.y - by);
        const cursorLock = pointer.alpha * Math.max(0, 1 - distCursor / 145);

        if (cursorLock > 0.7 && now - lastHoverPingAt > 900) {
          lastHoverPingAt = now;
          pings.push({
            x: bx,
            y: by,
            startTime: now,
            durationMs: 950,
            maxRadius: 52,
            rgb,
          });
          if (pings.length > 7) pings.shift();
        }

        const baseIntensity = blip.kind === "red" ? 0.3 : 0.22;
        const intensity = Math.min(1, baseIntensity + sweepGlow + cursorLock * 0.9);

        ctx.save();
        // Crisp phosphor glow halo
        const haloR = blip.kind === "red" ? 11 + intensity * 9 : 8 + intensity * 7;
        const halo = ctx.createRadialGradient(bx, by, 0, bx, by, haloR);
        halo.addColorStop(0, `rgba(${rgb}, ${intensity * (isDark ? 0.5 : 0.38)})`);
        halo.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(bx, by, haloR, 0, TAU);
        ctx.fill();

        // Crisp colored dot core + bright HD pinpoint center
        const dotR = cursorLock > 0.2 ? 3.2 : blip.kind === "red" ? 2.75 : 2.3;
        ctx.beginPath();
        ctx.arc(bx, by, dotR, 0, TAU);
        ctx.fillStyle = `rgba(${rgb}, ${Math.min(1, 0.35 + intensity * 0.65)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(bx, by, 1.15, 0, TAU);
        ctx.fillStyle = isDark
          ? `rgba(255, 255, 255, ${0.35 + intensity * 0.55})`
          : `rgba(255, 255, 255, ${0.5 + intensity * 0.45})`;
        ctx.fill();

        // Fine perimeter ring around red contacts or hovered contacts
        if (blip.kind === "red" || cursorLock > 0.2) {
          ctx.beginPath();
          ctx.arc(bx, by, dotR + 3.2, 0, TAU);
          ctx.lineWidth = 1.0;
          ctx.strokeStyle = `rgba(${rgb}, ${
            cursorLock > 0.2 ? cursorLock * 0.7 : 0.28 * intensity
          })`;
          ctx.stroke();
        }

        // Precision target-lock corner brackets on cursor proximity
        if (cursorLock > 0.2) {
          const bSize = 10 - cursorLock * 2;
          const arm = 3.8;
          ctx.lineWidth = 1.2;
          ctx.strokeStyle = `rgba(${rgb}, ${cursorLock * 0.9})`;
          ctx.beginPath();
          ctx.moveTo(bx - bSize, by - bSize + arm);
          ctx.lineTo(bx - bSize, by - bSize);
          ctx.lineTo(bx - bSize + arm, by - bSize);
          ctx.moveTo(bx + bSize - arm, by - bSize);
          ctx.lineTo(bx + bSize, by - bSize);
          ctx.lineTo(bx + bSize, by - bSize + arm);
          ctx.moveTo(bx - bSize, by + bSize - arm);
          ctx.lineTo(bx - bSize, by + bSize);
          ctx.lineTo(bx - bSize + arm, by + bSize);
          ctx.moveTo(bx + bSize - arm, by + bSize);
          ctx.lineTo(bx + bSize, by + bSize);
          ctx.lineTo(bx + bSize, by + bSize - arm);
          ctx.stroke();
        }
        ctx.restore();
      });

      // 8. Expanding Pulse Waves
      for (let i = pings.length - 1; i >= 0; i--) {
        const ping = pings[i];
        const progress = (now - ping.startTime) / ping.durationMs;
        if (progress >= 1) {
          pings.splice(i, 1);
          continue;
        }
        const eased = 1 - Math.pow(1 - progress, 2);
        const r = 4 + eased * ping.maxRadius;
        const alpha = (1 - progress) * (isDark ? 0.36 : 0.28);
        ctx.save();
        ctx.beginPath();
        ctx.arc(ping.x, ping.y, r, 0, TAU);
        ctx.lineWidth = 1.3;
        ctx.strokeStyle = `rgba(${ping.rgb || brightRgb}, ${alpha})`;
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      if (docResizeObserver) docResizeObserver.disconnect();
      window.removeEventListener("resize", updateBounds);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <div className={`relative isolate bg-[var(--canvas-bg)] ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 print:hidden"
      />
      <div className="relative z-10 flex-1 flex flex-col">{children}</div>
    </div>
  );
}
