"use client";

import React from "react";
import Link from "next/link";
import { 
  FileText, 
  Terminal, 
  Sparkles, 
  Zap, 
  LayoutDashboard, 
  ArrowRight, 
  CheckCircle2, 
  BookOpen 
} from "lucide-react";

interface FeatureCard {
  title: string;
  badge: string;
  stage: string;
  description: string;
  icon: React.ElementType;
  accentColor: string;
  actionUrl: string;
  actionLabel: string;
  highlights: string[];
}

const features: FeatureCard[] = [
  {
    title: "PIQ Form 107-A Review & Interview Questions",
    badge: "PIQ DOSSIER",
    stage: "Personal Interview Prep",
    description:
      "Fill or upload your SSB PIQ form (Form 107-A) to review gaps early and see probable Interviewing Officer (IO) questions built from your real education, hobbies, and background.",
    icon: FileText,
    accentColor: "var(--primary-accent)",
    actionUrl: "/profile",
    actionLabel: "Open PIQ Form Analyzer",
    highlights: [
      "14-section Form 107-A structure",
      "Highlights weak points before the board",
      "Generates probable IO questions",
    ],
  },
  {
    title: "OIR Verbal & Non-Verbal Booklets",
    badge: "STAGE-1 OIR",
    stage: "Day 1 Screening",
    description:
      "Practice OIR tests under real booklet timers with verbal and non-verbal reasoning sets (including spatial cubes and figures) and see your DIPR OIR Grade from 1 to 5.",
    icon: Terminal,
    accentColor: "var(--primary-accent)",
    actionUrl: "/screening/oir",
    actionLabel: "Practice OIR Booklets",
    highlights: [
      "Verbal & non-verbal practice booklets",
      "Strict booklet countdown timers",
      "Official OIR 1 to 5 grade score",
    ],
  },
  {
    title: "PPDT Picture Perception & Story Simulator",
    badge: "STAGE-1 PPDT",
    stage: "Day 1 Screening",
    description:
      "Practice with a 30-second picture view, 4-minute writing timer, and audio buzzer. Submit a photo of your handwritten sheet or type online for structured story feedback.",
    icon: Sparkles,
    accentColor: "var(--gold-accent)",
    actionUrl: "/screening/ppdt",
    actionLabel: "Launch PPDT Simulator",
    highlights: [
      "10 non-repeating hazy practice slides",
      "30s projection + 4m writing buzzer",
      "Character box & action-flow feedback",
    ],
  },
  {
    title: "CSSS & OPAM Computerised Screening",
    badge: "DIPR TRIALS",
    stage: "Day 1 Computerised Lab",
    description:
      "Train on computerised CSSS cognitive questions (16–30s timers, headphone tone tests, memory grids, 3D cube nets) and OPAM 15-OLQ consistency tests across 3 practice sets.",
    icon: Zap,
    accentColor: "#10b981",
    actionUrl: "/screening/csss",
    actionLabel: "Try CSSS & OPAM Tests",
    highlights: [
      "3 modular sets each for CSSS & OPAM",
      "16–30s strict auto-advance timers",
      "Consistency & Lie Scale review",
    ],
  },
  {
    title: "Stage-1 & Stage-2 Practice Dashboard",
    badge: "DASHBOARD",
    stage: "All 5 Days Organized",
    description:
      "Track your target entry (NDA, CDS, AFCAT, TGC, TES, NCC), access all Day-1 to Day-4 modules in one place, and check predicted CIQ focus areas.",
    icon: LayoutDashboard,
    accentColor: "var(--gold-accent)",
    actionUrl: "/dashboard",
    actionLabel: "Go to Candidate Dashboard",
    highlights: [
      "Organized Day 1 to Day 4 sections",
      "Tailored focus tip from your PIQ",
      "SSB, AFSB & NSB entry support",
    ],
  },
  {
    title: "15 OLQ & Screening Reference Guide",
    badge: "GUIDANCE",
    stage: "Stage-1 & Stage-2 Concepts",
    description:
      "Clear explanations of what assessors check in OIR, PPDT, Psychology, GTO, and Interview so you focus on honest everyday habits instead of rote answers.",
    icon: BookOpen,
    accentColor: "var(--primary-accent)",
    actionUrl: "/screening",
    actionLabel: "Explore Screening Hub",
    highlights: [
      "Zero confusing coaching jargon",
      "Stage-wise assessor expectations",
      "Stage-2 Psych & GTO tools in progress",
    ],
  },
];

export default function SSBPlatformFeatures() {
  return (
    <section className="py-20 sm:py-24 border-b border-[var(--canvas-border)] relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 75% 45%, var(--primary-glow), transparent 72%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header (anchor target placed here so scroll lands flush at the title) */}
        <div
          id="features"
          className="scroll-mt-[72px] max-w-3xl mx-auto text-center mb-14 sm:mb-18 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] border border-[var(--service-badge-border)] shadow-xs">
            <span>Practice Tools on SSB Astra</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--fg-primary)] tracking-tight">
            Practical{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary-accent)] to-[var(--gold-accent)]">
              SSB Preparation Tools
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--fg-secondary)] max-w-2xl mx-auto leading-relaxed">
            Once you know how the 5-day selection process works, practice each stage under actual board time limits before reporting.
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
                  <div className="flex items-center justify-between">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center border transition-transform group-hover:scale-105 shadow-xs"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${feat.accentColor} 12%, transparent)`,
                        borderColor: `color-mix(in srgb, ${feat.accentColor} 25%, transparent)`,
                        color: feat.accentColor,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="text-right">
                      <span className="text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] border border-[var(--service-badge-border)] block">
                        {feat.badge}
                      </span>
                      <span className="text-[9px] font-mono text-[var(--fg-muted)] block mt-0.5">
                        {feat.stage}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-[var(--fg-primary)] group-hover:text-[var(--primary-accent)] transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-[var(--fg-secondary)] leading-relaxed mt-2 font-sans">
                      {feat.description}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-[var(--canvas-border-subtle)] text-[11px] font-sans text-[var(--fg-secondary)]">
                    {feat.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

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

        {/* Bottom CTA Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl border border-[var(--gold-accent)]/30 bg-[var(--canvas-surface)] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-[10px] font-mono font-bold text-[var(--gold-accent)] uppercase tracking-wider block">
              READY TO PRACTICE
            </span>
            <h4 className="text-lg sm:text-xl font-extrabold text-[var(--fg-primary)]">
              Start Practicing for Your Next SSB Attempt
            </h4>
            <p className="text-xs text-[var(--fg-secondary)] max-w-xl">
              Create your candidate account to save your PIQ form, attempt timed screening tests, and track your progress.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider text-white bg-[var(--primary-accent)] hover:bg-[var(--primary-hover)] transition-all shadow-md active:scale-95 shrink-0 cursor-pointer"
          >
            <span>Open Candidate Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
