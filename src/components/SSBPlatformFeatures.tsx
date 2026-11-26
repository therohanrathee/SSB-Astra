"use client";

import React from "react";
import Link from "next/link";
import { 
  FileText, 
  Terminal, 
  Sparkles, 
  Zap, 
  Compass, 
  UserCheck, 
  ArrowRight, 
  CheckCircle2, 
  Cpu 
} from "lucide-react";

interface FeatureCard {
  title: string;
  badge: string;
  dayMapping: string;
  description: string;
  icon: React.ElementType;
  accentColor: string;
  actionUrl: string;
  actionLabel: string;
  highlights: string[];
}

const features: FeatureCard[] = [
  {
    title: "PIQ Form 107-A Deep Scan & Predictor",
    badge: "FOUNDATION DOSSIER",
    dayMapping: "Pre-SSB & Stage-2 Interview",
    description:
      "Autofill or scan your physical 14-section PIQ dossier. Our engine computes your Officer Readiness Score (0-100), identifies psychological red flags, and forecasts tailored rapid-fire CIQ questions.",
    icon: FileText,
    accentColor: "var(--primary-accent)",
    actionUrl: "/profile",
    actionLabel: "Analyze PIQ Dossier",
    highlights: [
      "14-Section Form 107-A validation",
      "Red-flag vulnerability audit",
      "Tailored IO CIQ question generator",
    ],
  },
  {
    title: "Official OIR Booklet CBT Engine",
    badge: "STAGE-1 COGNITIVE",
    dayMapping: "Day 01 Screening Battery",
    description:
      "Digitized DIPR verbal & non-verbal booklets in an authentic Testbook-style computer terminal. Strict countdown timers, right-hand palette, and official DIPR OIR Grade 1 to 5 calculation.",
    icon: Terminal,
    accentColor: "var(--primary-accent)",
    actionUrl: "/screening/oir",
    actionLabel: "Practice OIR Booklets",
    highlights: [
      "Authentic verbal & non-verbal sets",
      "Strict booklet-specific countdown timers",
      "Official DIPR OIR 1 to 5 conversion",
    ],
  },
  {
    title: "PPDT & TAT Psychological Simulator",
    badge: "PROJECTION ENGINE",
    dayMapping: "Day 01 PPDT & Day 02 Psychology",
    description:
      "30-second authentic projection timer, strict 4-minute paper writing buzzer, and mobile QR code instant scan. Psychometric evaluation verifies hero projection, theme maturity, and avoidance of rote coaching traps.",
    icon: Sparkles,
    accentColor: "var(--gold-accent)",
    actionUrl: "/screening/ppdt",
    actionLabel: "Launch PPDT Simulator",
    highlights: [
      "30s authentic hazy slide projection",
      "Physical paper writing with 4-min buzzer",
      "Mobile QR code photo scan & analysis",
    ],
  },
  {
    title: "CSSS & OPAM Synthesizer Battery",
    badge: "DE NOVO DIPR SUITE",
    dayMapping: "Day 01 Computerised Trial Labs",
    description:
      "Web Audio API synthesizer for acoustic frequency discrimination, 8s working memory flash matrices, 3D net cube folding, paired consistency twin validation, and anti-faking Lie Scale filters.",
    icon: Zap,
    accentColor: "#10b981",
    actionUrl: "/screening/csss",
    actionLabel: "Start CSSS & OPAM Trial",
    highlights: [
      "Web Audio synthesizer frequency tests",
      "16-30s per-question auto-advance",
      "15 OLQ radar & Lie Scale detection",
    ],
  },
  {
    title: "Interactive Sand-Model GPE Solver",
    badge: "GTO GROUND TACTICS",
    dayMapping: "Day 03 & 04 GTO Series",
    description:
      "Military sand-model map visualizer. Practice multi-priority crisis response, time-speed-distance resource allocation, and cantilever fulcrum mechanics for outdoor PGT/HGT obstacles.",
    icon: Compass,
    accentColor: "var(--gold-accent)",
    actionUrl: "/dashboard",
    actionLabel: "Open GTO Ground Lab",
    highlights: [
      "Sand-model crisis map plotting",
      "Cantilever fulcrum physics solver",
      "Structured 5-step GPE solution framework",
    ],
  },
  {
    title: "IO Rapid-Fire CIQ Audio Drill",
    badge: "STAGE-2 INTERVIEW",
    dayMapping: "Day 02 to 04 Personal Interview",
    description:
      "Rapid-fire audio simulator firing 10 to 15 questions per breath across academics, family relations, hobbies, and defense current affairs with psychological pacing and response capture.",
    icon: UserCheck,
    accentColor: "var(--primary-accent)",
    actionUrl: "/dashboard",
    actionLabel: "Drill Interview Questions",
    highlights: [
      "CIQ 1 to 5 rapid-fire audio sequences",
      "PIQ defense & cross-examination",
      "Armed Forces GK & geopolitical feed",
    ],
  },
];

export default function SSBPlatformFeatures() {
  return (
    <section id="features" className="scroll-mt-16 py-24 sm:py-32 bg-[var(--canvas-surface-subtle)] border-b border-[var(--canvas-border)] relative overflow-hidden">
      
      {/* Fast CSS Radial Ambient Gradient */}
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 75% 45%, var(--primary-glow), transparent 72%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] border border-[var(--service-badge-border)] shadow-xs">
            <Cpu className="w-3.5 h-3.5 text-[var(--primary-accent)]" />
            <span>Weaponry & Simulator Modules</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--fg-primary)] tracking-tight">
            Engineered for Every Stage of the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary-accent)] to-[var(--gold-accent)]">
              SSB Gauntlet
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--fg-secondary)] max-w-2xl mx-auto leading-relaxed">
            SSB Astra is not a generic question bank. Every simulator is precision-calibrated to match the exact time constraints, sensory pressures, and psychological rubrics of the Services Selection Board.
          </p>
        </div>

        {/* 6-Card Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="hud-corner rounded-2xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-[var(--primary-accent)] transition-all flex flex-col justify-between group space-y-6"
              >
                <div className="space-y-4">
                  
                  {/* Top Bar: Icon & Badge */}
                  <div className="flex items-center justify-between">
                    <div 
                      className="w-11 h-11 rounded-xl flex items-center justify-center border transition-transform group-hover:scale-105 shadow-xs"
                      style={{ 
                        backgroundColor: `color-mix(in srgb, ${feat.accentColor} 12%, transparent)`,
                        borderColor: `color-mix(in srgb, ${feat.accentColor} 25%, transparent)`,
                        color: feat.accentColor 
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="text-right">
                      <span className="text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] border border-[var(--service-badge-border)] block">
                        {feat.badge}
                      </span>
                      <span className="text-[9px] font-mono text-[var(--fg-muted)] block mt-0.5">
                        {feat.dayMapping}
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-lg font-extrabold text-[var(--fg-primary)] group-hover:text-[var(--primary-accent)] transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-[var(--fg-secondary)] leading-relaxed mt-2 font-sans">
                      {feat.description}
                    </p>
                  </div>

                  {/* Highlights Bullet List */}
                  <div className="space-y-1.5 pt-2 border-t border-[var(--canvas-border-subtle)] text-[11px] font-sans text-[var(--fg-secondary)]">
                    {feat.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Bottom Action Link */}
                <Link
                  href={feat.actionUrl}
                  className="w-full flex items-center justify-between p-2.5 px-3.5 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface-subtle)] hover:bg-[var(--primary-accent)] text-[var(--fg-primary)] hover:text-white transition-all text-xs font-mono font-bold group-hover:border-[var(--primary-accent)] cursor-pointer"
                >
                  <span>{feat.actionLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

              </div>
            );
          })}
        </div>

        {/* Tactical Command Banner at Bottom */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl border border-[var(--gold-accent)]/30 bg-gradient-to-r from-[var(--canvas-surface)] via-[var(--canvas-surface-subtle)] to-[var(--canvas-surface)] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-[10px] font-mono font-bold text-[var(--gold-accent)] uppercase tracking-wider block">
              RECOMMENDATION READINESS
            </span>
            <h4 className="text-lg sm:text-xl font-extrabold text-[var(--fg-primary)]">
              Begin Your Stage-1 & Stage-2 Preparation Today
            </h4>
            <p className="text-xs text-[var(--fg-secondary)] max-w-xl">
              Access the full testing battery inside Candidate HQ. Build confidence before facing the board.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider text-white bg-[var(--primary-accent)] hover:bg-[var(--primary-hover)] transition-all shadow-md active:scale-95 shrink-0 cursor-pointer"
          >
            <span>Launch Candidate HQ</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>

    </section>
  );
}
