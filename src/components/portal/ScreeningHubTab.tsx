"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  Terminal,
  PlayCircle,
  Sparkles,
  Award,
  ShieldAlert,
  Zap,
  ArrowRight,
} from "lucide-react";

export default function ScreeningHubTab() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-16 w-full space-y-6 flex-1">
      {/* 1. Official Operational Advisory Banner */}
      <div className="p-4 sm:p-5 rounded-2xl glass-panel border-[var(--gold-accent)]/40 relative overflow-hidden">
        <div className="flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-[var(--gold-accent)]/15 border border-[var(--gold-accent)]/30 flex items-center justify-center text-[var(--gold-accent)] shrink-0 mt-0.5">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-[var(--gold-accent)] uppercase tracking-wider">
                OFFICIAL SCREENING PROTOCOL ADVISORY
              </span>
              <span className="text-[9px] px-2 py-0.5 rounded bg-[var(--gold-accent)]/15 text-[var(--gold-accent)] font-bold border border-[var(--gold-accent)]/30">
                DUAL-BATTERY PREPARATION
              </span>
            </div>
            <p className="text-xs text-[var(--fg-secondary)] font-sans leading-relaxed">
              The <strong>New DIPR System (CSSS + OPAM)</strong> is currently being administered at select Selection Boards in trial batches, while the <strong>Legacy System (OIR Booklets + PPDT)</strong> remains the primary operational screening standard across the Indian Army, Navy, and Air Force. To ensure 100% recommendation readiness, candidates must practice both testing systems.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Dual-Column Symmetrical Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT COLUMN: ACTIVE OPERATIONAL LEGACY SCREENING (OIR + PPDT) */}
        <div className="p-5 sm:p-6 rounded-2xl border-2 glass-panel border-[var(--primary-accent)]/40 flex flex-col justify-between relative overflow-hidden group space-y-6">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--primary-accent)]/5 rounded-full blur-3xl pointer-events-none" />

          <div>
            {/* Header Badge */}
            <div className="flex items-center justify-between mb-3 border-b border-[var(--canvas-border)]/45 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[var(--primary-accent)]/10 text-[var(--primary-accent)] flex items-center justify-center border border-[var(--primary-accent)]/20">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold tracking-wide text-[var(--fg-primary)]">
                    LEGACY SCREENING SYSTEM
                  </h2>
                  <span className="text-[9px] text-[var(--primary-accent)] font-bold tracking-wider uppercase block">
                    Active Operational Protocol (All Boards)
                  </span>
                </div>
              </div>

              <span className="text-[9px] font-bold px-2.5 py-1 rounded-full bg-[var(--military-olive)]/15 text-[var(--military-olive)] border border-[var(--military-olive)]/30">
                PRIMARY STANDARD
              </span>
            </div>

            <p className="text-xs text-[var(--fg-secondary)] font-sans leading-relaxed mb-5">
              The battle-tested 2-stage battery followed across Prayagraj (Allahabad), Bhopal, Bengaluru, Kapurthala, Gandhinagar, Varanasi, Dehradun, Coimbatore, Visakhapatnam, and Kolkata.
            </p>

            {/* Sub-Module 1: OIR CBT Question Simulator */}
            <div className="p-4 rounded-xl glass-subpanel space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[var(--primary-accent)]" />
                  <span className="text-xs font-bold text-[var(--fg-primary)]">
                    Part 1: Officer Intelligence Rating (OIR)
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[var(--primary-accent)] font-bold">
                  Basic Reasoning &amp; Speed
                </span>
              </div>

              <div className="space-y-1.5 text-[11px] font-sans leading-relaxed">
                <p className="text-[var(--fg-secondary)]">
                  <strong className="text-[var(--fg-primary)]">What to Expect:</strong> 40–50 verbal and non-verbal reasoning problems solved under strict booklet time limits (approx. 17–30 mins).
                </p>
                <p className="text-[var(--fg-muted)]">
                  <strong className="text-[var(--fg-primary)]">Assessor Motive:</strong> Assessors evaluate your innate analytical acumen, numerical-logical reasoning, and mental processing speed under pressure. Your rating establishes your official DIPR OIR benchmark (Rating 1 to 5).
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                <div className="p-2 rounded glass-chip">
                  <span className="text-[var(--fg-muted)] block">EVALUATION METRIC</span>
                  <span className="font-bold text-[var(--fg-primary)]">Logical &amp; Spatial Reasoning</span>
                </div>
                <div className="p-2 rounded glass-chip">
                  <span className="text-[var(--fg-muted)] block">BENCHMARK</span>
                  <span className="font-bold text-[var(--primary-accent)]">DIPR OIR Grade 1 to 5</span>
                </div>
              </div>

              <Link
                href="/screening/oir"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[var(--primary-accent)] hover:bg-[var(--primary-hover)] text-white text-xs font-bold transition-all shadow-sm active:scale-95"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Start OIR Test</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Sub-Module 2: PPDT Simulator */}
            <div className="p-4 rounded-xl glass-subpanel space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[var(--gold-accent)]" />
                  <span className="text-xs font-bold text-[var(--fg-primary)]">
                    Part 2: PPDT (Picture Perception &amp; Discussion)
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[var(--gold-accent)] font-bold">
                  Perceptual Projection
                </span>
              </div>

              <div className="space-y-1.5 text-[11px] font-sans leading-relaxed">
                <p className="text-[var(--fg-secondary)]">
                  <strong className="text-[var(--fg-primary)]">What to Expect:</strong> 30s observation of an ambiguous, hazy picture, 1 min to record character details (number, age, sex, mood) &amp; action, followed by 4 mins to formulate a complete individual story.
                </p>
                <p className="text-[var(--fg-muted)]">
                  <strong className="text-[var(--gold-accent)]">Assessor Motive:</strong> Assessors evaluate how you perceive situations and project your spontaneous thought processes. <span className="text-[var(--fg-primary)] font-semibold">Remember: No perspective or story theme is right or wrong</span> — assessors strictly observe how you structure thinking, maintain realism, and exhibit constructive, action-oriented leadership.
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] text-[var(--fg-muted)] flex-wrap">
                <span className="px-2 py-0.5 rounded glass-chip">
                  30s Ambiguous Observation
                </span>
                <span className="px-2 py-0.5 rounded glass-chip">
                  No Perspective Is Wrong or Right
                </span>
                <span className="px-2 py-0.5 rounded glass-chip">
                  Constructive Action &amp; Initiative
                </span>
                <span className="px-2 py-0.5 rounded glass-chip">
                  Individual Narrative Framing
                </span>
              </div>

              <Link
                href="/screening/ppdt"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg glass-chip hover:border-[var(--gold-accent)] hover:bg-[var(--canvas-surface)]/15 text-[var(--fg-primary)] text-xs font-bold transition-all active:scale-95"
              >
                <PlayCircle className="w-4 h-4 text-[var(--gold-accent)]" />
                <span>Launch PPDT Simulator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="pt-2 text-[10px] text-[var(--fg-muted)] flex items-center justify-between border-t border-[var(--canvas-border)]/45">
            <span>Includes Official Authentic Booklets &amp; Scored Sets</span>
            <span className="text-emerald-500 font-bold">Ready to Practice</span>
          </div>
        </div>

        {/* RIGHT COLUMN: NEW DIPR SYSTEM (CSSS + OPAM COMPUTERIZED) */}
        <div className="p-5 sm:p-6 rounded-2xl glass-panel flex flex-col justify-between relative overflow-hidden group space-y-6">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div>
            {/* Header Badge */}
            <div className="flex items-center justify-between mb-3 border-b border-[var(--canvas-border)]/45 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20">
                  <Terminal className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold tracking-wide text-[var(--fg-primary)]">
                    NEW DIPR SCREENING BATTERY
                  </h2>
                  <span className="text-[9px] text-emerald-500 font-bold tracking-wider uppercase block">
                    Computerised Testing (CSSS + OPAM)
                  </span>
                </div>
              </div>

              <span className="text-[9px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
                TRIAL BATCHES
              </span>
            </div>

            <p className="text-xs text-[var(--fg-secondary)] font-sans leading-relaxed mb-5">
              The next-generation computerized selection battery developed by the Defence Institute of Psychological Research (DRDO), being rolled out at select SSB computer labs.
            </p>

            {/* Sub-Module 1: CSSS Cognitive Battery */}
            <div className="p-4 rounded-xl glass-subpanel space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs font-bold text-[var(--fg-primary)]">
                    Battery 1: CSSS Cognitive Engine
                  </span>
                </div>
                <span className="text-[10px] font-mono text-emerald-500 font-bold">
                  Cognitive Speed &amp; Memory
                </span>
              </div>

              <div className="space-y-1.5 text-[11px] font-sans leading-relaxed">
                <p className="text-[var(--fg-secondary)]">
                  <strong className="text-[var(--fg-primary)]">What to Expect:</strong> Rapid computerised battery measuring working memory recall, selective attention, spatial box folding, and audio signal discrimination under strict 16–30s micro-timers with zero backtracking.
                </p>
                <p className="text-[var(--fg-muted)]">
                  <strong className="text-emerald-500">Assessor Motive:</strong> Assessors evaluate your cognitive processing speed, divided attention, and short-term retention fidelity required during high-tempo military operational tasks.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                <div className="p-2 rounded glass-chip">
                  <span className="text-[var(--fg-muted)] block">CORE TESTING</span>
                  <span className="font-bold text-emerald-500">Memory, Spatial &amp; Audio</span>
                </div>
                <div className="p-2 rounded glass-chip">
                  <span className="text-[var(--fg-muted)] block">TEMPO RULE</span>
                  <span className="font-bold text-[var(--fg-primary)]">16-30s / Q Auto-Advance</span>
                </div>
              </div>

              <Link
                href="/screening/csss"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Start CSSS Cognitive Trial</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Sub-Module 2: OPAM Psychometric Measure */}
            <div className="p-4 rounded-xl glass-subpanel space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs font-bold text-[var(--fg-primary)]">
                    Battery 2: OPAM Psychometrics
                  </span>
                </div>
                <span className="text-[10px] font-mono text-emerald-500 font-bold">
                  15 OLQs &amp; Consistency
                </span>
              </div>

              <div className="space-y-1.5 text-[11px] font-sans leading-relaxed">
                <p className="text-[var(--fg-secondary)]">
                  <strong className="text-[var(--fg-primary)]">What to Expect:</strong> Timed self-administered psychometric statements evaluating personal attitudes, work habits, social dynamics, and decision-making under stress.
                </p>
                <p className="text-[var(--fg-muted)]">
                  <strong className="text-emerald-500">Assessor Motive:</strong> Assessors evaluate your natural temperament across the 15 Officer Like Qualities (OLQs), testing for behavioural congruence, emotional resilience, and honesty through embedded consistency twin-pairs.
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] text-[var(--fg-muted)] flex-wrap">
                <span className="px-2 py-0.5 rounded glass-chip">
                  15 Factor OLQ Dimensions
                </span>
                <span className="px-2 py-0.5 rounded glass-chip">
                  Behavioural Authenticity
                </span>
                <span className="px-2 py-0.5 rounded glass-chip">
                  Consistency Twin-Pairing
                </span>
                <span className="px-2 py-0.5 rounded glass-chip">
                  Emotional Resilience
                </span>
              </div>

              <Link
                href="/screening/opam"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg glass-chip hover:border-emerald-500 hover:bg-[var(--canvas-surface)]/15 text-[var(--fg-primary)] text-xs font-bold transition-all active:scale-95 cursor-pointer"
              >
                <PlayCircle className="w-4 h-4 text-emerald-500" />
                <span>Start OPAM Assessment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="pt-2 text-[10px] text-[var(--fg-muted)] flex items-center justify-between border-t border-[var(--canvas-border)]/45">
            <span>Trial Protocol (Computer Labs at 1 AFSB, 24 SSB, etc.)</span>
            <span className="text-emerald-500 font-bold">In Active Development</span>
          </div>
        </div>
      </div>
    </main>
  );
}
