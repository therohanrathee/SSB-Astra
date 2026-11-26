"use client";

import React from "react";
import { 
  MapPin, 
  Terminal, 
  Sparkles, 
  BookOpen, 
  Compass, 
  UserCheck, 
  Award, 
  CheckCircle2, 
  Zap, 
  GitBranch, 
  Activity, 
  ArrowRight,
  ShieldCheck,
  Clock
} from "lucide-react";
import Link from "next/link";

/**
 * Clean vertical connector between each day of the SSB schedule.
 */
function StageConnector({ height = 64, label }: { height?: number; label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center my-4 pointer-events-none">
      <div 
        className="w-1 bg-gradient-to-b from-[var(--primary-accent)] to-[var(--gold-accent)] relative rounded-full shadow-[0_0_8px_var(--primary-accent)]"
        style={{ height: `${height}px` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[var(--canvas-surface)] border-2 border-[var(--primary-accent)] shadow-sm" />
      </div>
      {label && (
        <span className="text-[10px] font-mono font-bold text-[var(--fg-muted)] uppercase tracking-widest mt-2">
          {label}
        </span>
      )}
    </div>
  );
}

export default function SSBProcessJourney() {
  return (
    <section className="relative py-20 sm:py-24 text-[var(--fg-primary)] font-sans border-b border-[var(--canvas-border)] overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[550px] -z-10"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 30%, var(--primary-glow), transparent 72%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header (anchor target placed here so scroll lands flush at the title) */}
        <div
          id="ssb-journey"
          className="scroll-mt-[72px] max-w-3xl mx-auto text-center mb-16 sm:mb-20 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] border border-[var(--service-badge-border)] shadow-xs">
            <Activity className="w-3.5 h-3.5 text-[var(--primary-accent)]" />
            <span>5-Day SSB Selection Schedule</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--fg-primary)] font-sans">
            How the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary-accent)] to-[var(--gold-accent)]">
              5-Day SSB Process
            </span>{" "}
            Works
          </h2>

          <p className="text-sm sm:text-base text-[var(--fg-secondary)] max-w-2xl mx-auto leading-relaxed font-sans">
            Every candidate going through SSB, AFSB, or NSB faces the same two-stage testing schedule. Follow each day below—including the two screening formats used on Day 1—so you know what to expect before your reporting date.
          </p>
        </div>

        <div className="space-y-0">
          {/* STAGE 0: DAY 00 — ARRIVAL & REPORTING */}
          <div className="relative max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--canvas-surface)] border border-[var(--canvas-border)] shadow-sm font-mono text-xs font-bold text-[var(--primary-accent)]">
                <MapPin className="w-3.5 h-3.5" />
                <span>DAY 0: REPORTING &amp; DOCUMENT CHECK</span>
              </div>
            </div>

            <div className="hud-corner rounded-2xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--canvas-border-subtle)] pb-4">
                <div>
                  <span className="text-[10px] font-mono text-[var(--fg-muted)] uppercase tracking-wider block">
                    ARRIVAL &amp; VERIFICATION
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)]">
                    Reporting at the Selection Centre
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] text-xs font-mono font-semibold self-start sm:self-auto">
                  <Clock className="w-3.5 h-3.5" />
                  <span>06:30 – 10:00 HRS</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed font-sans">
                You report at the MCO railway station desk or directly at your SSB centre (such as Prayagraj, Bhopal, Bengaluru, Kapurthala, Gandhinagar, Varanasi, Dehradun, Coimbatore, Visakhapatnam, or Kolkata).
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
                <div className="p-3.5 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1.5">
                  <span className="text-xs font-bold text-[var(--fg-primary)] block">
                    1. Document Verification
                  </span>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">
                    Staff verify your call letter, original 10th/12th/degree certificates, and government ID.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1.5">
                  <span className="text-xs font-bold text-[var(--fg-primary)] block">
                    2. Stage-1 Chest Numbers
                  </span>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">
                    You get a temporary chest number and fill your personal forms before Stage-1 testing begins.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1.5">
                  <span className="text-xs font-bold text-[var(--fg-primary)] block">
                    3. Opening Briefing
                  </span>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">
                    Board staff explain camp timings, discipline guidelines, and mobile phone deposit rules.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--canvas-border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono text-[var(--fg-muted)] gap-2">
                <span>No testing marks are given on Day 0 (Administrative only)</span>
                <span className="text-[var(--gold-accent)] font-semibold">Ready for Stage-1</span>
              </div>
            </div>
          </div>

          <StageConnector height={56} label="Day 1 Morning" />

          {/* STAGE 1: DAY 01 — SCREENING SPLIT */}
          <div className="relative">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center justify-center mb-3">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--gold-accent)]/15 border border-[var(--gold-accent)]/30 font-mono text-xs font-bold text-[var(--gold-accent)] shadow-xs">
                  <GitBranch className="w-4 h-4" />
                  <span>DAY 1: STAGE-1 SCREENING TEST</span>
                </div>
              </div>

              <div className="text-center space-y-2 p-5 rounded-2xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] shadow-xs">
                <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)] font-sans">
                  Two Screening Formats: OIR + PPDT or CSSS + OPAM
                </h3>
                <p className="text-xs sm:text-sm text-[var(--fg-secondary)] max-w-xl mx-auto leading-relaxed font-sans">
                  Depending on your board and batch, Stage-1 Screening runs in one of two ways: the regular OIR + PPDT format used across SSB centres, or the newer computer-based CSSS + OPAM trials. Roughly 60–75% of reporting candidates are filtered out after Day 1.
                </p>
              </div>
            </div>

            {/* Branching SVG Connector (Desktop) */}
            <div className="hidden lg:block w-full h-16 pointer-events-none my-1">
              <svg className="w-full h-full" viewBox="0 0 1000 64" preserveAspectRatio="none">
                <path
                  d="M 500,0 C 500,32 260,32 260,64"
                  fill="none"
                  stroke="var(--primary-accent)"
                  strokeWidth="2.5"
                  className="opacity-80"
                />
                <path
                  d="M 500,0 C 500,32 740,32 740,64"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  className="opacity-80"
                />
                <circle cx="500" cy="2" r="5" fill="var(--gold-accent)" />
                <circle cx="260" cy="62" r="4.5" fill="var(--primary-accent)" />
                <circle cx="740" cy="62" r="4.5" fill="#10b981" />
              </svg>
            </div>

            {/* Parallel Stage-1 Screening Branches */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch pt-3 lg:pt-0">
              {/* PATH A: REGULAR OIR + PPDT */}
              <div className="hud-corner rounded-2xl border-2 border-[var(--primary-accent)]/50 bg-[var(--canvas-surface)] p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[var(--canvas-border-subtle)] pb-3.5">
                    <div>
                      <span className="text-[10px] font-mono text-[var(--primary-accent)] font-bold uppercase tracking-wider block">
                        PATH A • STANDARD SCREENING
                      </span>
                      <h4 className="text-lg sm:text-xl font-extrabold text-[var(--fg-primary)] font-sans">
                        OIR Test + PPDT
                      </h4>
                    </div>
                    <span className="text-[9px] font-mono font-bold px-2.5 py-1 rounded-full bg-[var(--primary-accent)]/10 text-[var(--primary-accent)] border border-[var(--primary-accent)]/30">
                      ALL SSB CENTRES
                    </span>
                  </div>

                  <p className="text-xs text-[var(--fg-secondary)] leading-relaxed font-sans">
                    The regular Stage-1 format followed at Army, Navy, and Air Force boards across India.
                  </p>

                  {/* OIR */}
                  <div className="p-4 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface-subtle)] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--fg-primary)] flex items-center gap-1.5">
                        <Terminal className="w-4 h-4 text-[var(--primary-accent)]" />
                        <span>1. OIR (Officer Intelligence Rating)</span>
                      </span>
                      <span className="text-[10px] font-mono text-[var(--primary-accent)] font-semibold">
                        2 Booklets • 40–50 Qs Each
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--fg-secondary)] leading-relaxed font-sans">
                      Verbal and non-verbal reasoning questions (number series, analogies, cubes, odd-one-out) solved in 17–30 minutes per booklet. Scored on an official grade from <strong>OIR-1 to OIR-5</strong>.
                    </p>
                  </div>

                  {/* PPDT */}
                  <div className="p-4 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface-subtle)] space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--fg-primary)] flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-[var(--gold-accent)]" />
                        <span>2. PPDT (Picture Perception &amp; Discussion)</span>
                      </span>
                      <span className="text-[10px] font-mono text-[var(--gold-accent)] font-semibold">
                        30s View + 4m Story + GD
                      </span>
                    </div>

                    <div className="space-y-1.5 text-[11px] text-[var(--fg-secondary)] font-sans">
                      <p>• <strong>30s Viewing:</strong> See an unclear black-and-white picture on screen.</p>
                      <p>• <strong>1m Character Box:</strong> Note age, sex, mood of characters seen and your story action line.</p>
                      <p>• <strong>4m Story Writing:</strong> Write a clear story (what led to it, what is happening, outcome).</p>
                      <p>• <strong>Narration &amp; GD:</strong> 1-minute narration per candidate followed by a group discussion to agree on a common story.</p>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[var(--canvas-surface)] border border-[var(--gold-accent)]/30 text-[10px] text-[var(--gold-accent)] font-medium">
                      <strong>What Assessors Check:</strong> Basic reasoning in OIR, and honest, practical observation plus calm participation in PPDT. No story idea is right or wrong.
                    </div>
                  </div>
                </div>

                <Link
                  href="/screening/oir"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[var(--primary-accent)] hover:bg-[var(--primary-hover)] text-white text-xs font-mono font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  <span>Practice OIR &amp; PPDT Tests</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* PATH B: NEW DIPR COMPUTERISED SCREENING */}
              <div className="hud-corner rounded-2xl border-2 border-emerald-500/50 bg-[var(--canvas-surface)] p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[var(--canvas-border-subtle)] pb-3.5">
                    <div>
                      <span className="text-[10px] font-mono text-emerald-500 font-bold uppercase tracking-wider block">
                        PATH B • COMPUTERISED BATTERY
                      </span>
                      <h4 className="text-lg sm:text-xl font-extrabold text-[var(--fg-primary)] font-sans">
                        CSSS + OPAM Screening
                      </h4>
                    </div>
                    <span className="text-[9px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/30">
                      DIPR TRIAL BATCHES
                    </span>
                  </div>

                  <p className="text-xs text-[var(--fg-secondary)] leading-relaxed font-sans">
                    Designed by DIPR (DRDO) for computerised testing labs (such as select AFSB and SSB trial batches) to test speed and personality consistently.
                  </p>

                  {/* CSSS */}
                  <div className="p-4 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface-subtle)] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--fg-primary)] flex items-center gap-1.5">
                        <Zap className="w-4 h-4 text-emerald-500" />
                        <span>1. CSSS Cognitive Test</span>
                      </span>
                      <span className="text-[10px] font-mono text-emerald-500 font-semibold">
                        ~70 Qs • 16–30s Each
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--fg-secondary)] leading-relaxed font-sans">
                      Screen-based questions with strict per-question timers and no going back. Includes headphone sound pitch comparison, memory grids, 3D cube folding, and speed scanning.
                    </p>
                  </div>

                  {/* OPAM */}
                  <div className="p-4 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface-subtle)] space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--fg-primary)] flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-emerald-500" />
                        <span>2. OPAM Personality Test</span>
                      </span>
                      <span className="text-[10px] font-mono text-emerald-500 font-semibold">
                        ~120 Items • Timed
                      </span>
                    </div>

                    <div className="space-y-1.5 text-[11px] text-[var(--fg-secondary)] font-sans">
                      <p>• <strong>15 OLQ Questions:</strong> Agree/disagree statements and situational preferences covering daily habits and teamwork.</p>
                      <p>• <strong>Consistency Pairs:</strong> Similar questions asked in different ways to check honest, steady answers.</p>
                      <p>• <strong>Over-Perfection Checks:</strong> Flags unnatural, overly idealized answers coached from books.</p>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[var(--canvas-surface)] border border-emerald-500/30 text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                      <strong>What Assessors Check:</strong> Mental speed, working memory, attention to audio/visual cues, and genuine everyday attitude.
                    </div>
                  </div>
                </div>

                <Link
                  href="/screening/csss"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-mono font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  <span>Practice CSSS &amp; OPAM Tests</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Converging SVG Connector (Desktop) */}
            <div className="hidden lg:block w-full h-16 pointer-events-none my-1">
              <svg className="w-full h-full" viewBox="0 0 1000 64" preserveAspectRatio="none">
                <path
                  d="M 260,0 C 260,32 500,32 500,64"
                  fill="none"
                  stroke="var(--primary-accent)"
                  strokeWidth="2.5"
                  className="opacity-80"
                />
                <path
                  d="M 740,0 C 740,32 500,32 500,64"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  className="opacity-80"
                />
                <circle cx="260" cy="2" r="4.5" fill="var(--primary-accent)" />
                <circle cx="740" cy="2" r="4.5" fill="#10b981" />
                <circle cx="500" cy="62" r="5" fill="#10b981" />
              </svg>
            </div>

            {/* CONVERGENCE NODE: SCREEN-IN RESULT */}
            <div className="max-w-2xl mx-auto pt-3 lg:pt-0">
              <div className="p-5 sm:p-6 rounded-2xl border-2 border-emerald-500/40 bg-[var(--canvas-surface)] shadow-sm text-center space-y-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold uppercase tracking-wider">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>STAGE-1 RESULT • 13:00 – 14:00 HRS</span>
                </div>

                <h4 className="text-lg sm:text-xl font-extrabold text-[var(--fg-primary)] font-sans">
                  Stage-1 Screen-In Result &amp; Stage-2 Allotment
                </h4>

                <p className="text-xs text-[var(--fg-secondary)] leading-relaxed font-sans max-w-lg mx-auto">
                  The Psychologist, GTO, and Interviewing Officer review Stage-1 scores together. Selected candidates stay back for Stage-2 testing with new permanent chest numbers; the rest depart after documentation and TA settlement.
                </p>
              </div>
            </div>
          </div>

          <StageConnector height={56} label="Stage-2 Begins" />

          {/* STAGE 2: DAY 02 — PSYCHOLOGY TESTS */}
          <div className="relative max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--canvas-surface)] border border-[var(--canvas-border)] shadow-sm font-mono text-xs font-bold text-[var(--primary-accent)]">
                <BookOpen className="w-3.5 h-3.5" />
                <span>DAY 2: SSB PSYCHOLOGY TESTS</span>
              </div>
            </div>

            <div className="hud-corner rounded-2xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--canvas-border-subtle)] pb-4">
                <div>
                  <span className="text-[10px] font-mono text-[var(--fg-muted)] uppercase tracking-wider block">
                    WRITTEN PROJECTION SERIES
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)] font-sans">
                    TAT, WAT, SRT &amp; Self-Description (SD)
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] text-xs font-mono font-semibold self-start sm:self-auto">
                  <Clock className="w-3.5 h-3.5" />
                  <span>07:00 – 10:30 HRS</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed font-sans">
                All four tests happen back-to-back in a silent testing hall. Tight timers leave very little time to overthink, helping the Psychologist see your natural thought pattern and habits.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div className="p-3.5 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-xs text-[var(--fg-primary)]">
                    <span>1. TAT (Thematic Apperception Test)</span>
                    <span className="text-[10px] font-mono text-[var(--primary-accent)]">11 Slides + 1 Blank</span>
                  </div>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed font-sans">
                    11 pictures (30s viewing + 4 minutes to write each story) followed by 1 blank slide where you imagine and write your own story.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-xs text-[var(--fg-primary)]">
                    <span>2. WAT (Word Association Test)</span>
                    <span className="text-[10px] font-mono text-[var(--primary-accent)]">60 Words • 15s Each</span>
                  </div>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed font-sans">
                    60 words flash one by one for 15 seconds each. Write a short, natural sentence showing the first thought that comes to mind.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-xs text-[var(--fg-primary)]">
                    <span>3. SRT (Situation Reaction Test)</span>
                    <span className="text-[10px] font-mono text-[var(--primary-accent)]">60 Situations • 30 Mins</span>
                  </div>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed font-sans">
                    60 everyday problems and unexpected situations in a booklet—about 30 seconds each to write how you respond practically.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-xs text-[var(--fg-primary)]">
                    <span>4. SD (Self-Description Test)</span>
                    <span className="text-[10px] font-mono text-[var(--primary-accent)]">5 Paragraphs • 15 Mins</span>
                  </div>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed font-sans">
                    Write honestly about what your parents, teachers/employers, friends, and you yourself think about you—plus habits you want to improve.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--canvas-border-subtle)] text-xs font-mono text-[var(--gold-accent)]">
                What Assessors Check: Consistency across your PIQ, stories, reactions, and self-description—not bookish answers.
              </div>
            </div>
          </div>

          <StageConnector height={56} label="Days 3 & 4 Outdoors" />

          {/* STAGE 3 & 4: DAY 03 & 04 — GTO TASKS */}
          <div className="relative max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--canvas-surface)] border border-[var(--canvas-border)] shadow-sm font-mono text-xs font-bold text-[var(--gold-accent)]">
                <Compass className="w-3.5 h-3.5" />
                <span>DAY 3 &amp; 4: GTO GROUND TASKS</span>
              </div>
            </div>

            <div className="hud-corner rounded-2xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--canvas-border-subtle)] pb-4">
                <div>
                  <span className="text-[10px] font-mono text-[var(--fg-muted)] uppercase tracking-wider block">
                    OUTDOOR GROUP &amp; INDIVIDUAL TASKS
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)] font-sans">
                    9 Tasks Conducted by the Group Testing Officer (GTO)
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] text-xs font-mono font-semibold self-start sm:self-auto">
                  <Clock className="w-3.5 h-3.5" />
                  <span>DAY 3 &amp; DAY 4</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed font-sans">
                Conducted outdoors in PT kit. The GTO watches how you work in a team, share practical ideas, handle physical obstacles, and take charge when assigned responsibility.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">1. Group Discussion (GD)</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">Two 20-minute open discussions on current affairs and social topics.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">2. Group Planning (GPE)</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">Plan how to solve multiple urgent problems on a sand-model map within time limits.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">3. Progressive Task (PGT)</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">Four group obstacle stages crossed with planks, ballis, ropes, and load.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">4. Half Group Task (HGT)</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">Group split in two so quieter candidates get clear room to contribute.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">5. Individual Obstacles</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">10 obstacles (Burma Bridge, Tiger Leap, etc.) worth 1–10 points in 3 minutes.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">6. Command Task</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">Act as commander, brief 2 helpers, and solve a ground obstacle under constraints.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">7. Snake Race (GOR)</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">High-energy team obstacle race carrying a rolled tent roll together.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">8. Lecturette</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">3 minutes to prepare, followed by a 3-minute solo talk on your chosen topic.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1 sm:col-span-2 md:col-span-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">9. Final Group Task</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">One last obstacle where the full group works together to wrap up.</p>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--canvas-border-subtle)] text-xs font-mono text-[var(--gold-accent)]">
                What Assessors Check: Cooperation, willingness to work, calm execution under stress, and helpful leadership.
              </div>
            </div>
          </div>

          <StageConnector height={56} label="Afternoons & Evenings" />

          {/* PARALLEL TRACK: PERSONAL INTERVIEW */}
          <div className="relative max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--canvas-surface)] border border-[var(--canvas-border)] shadow-sm font-mono text-xs font-bold text-[var(--primary-accent)]">
                <UserCheck className="w-3.5 h-3.5 text-[var(--gold-accent)]" />
                <span>DAY 2 TO 4: PERSONAL INTERVIEW</span>
              </div>
            </div>

            <div className="hud-corner rounded-2xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--canvas-border-subtle)] pb-4">
                <div>
                  <span className="text-[10px] font-mono text-[var(--fg-muted)] uppercase tracking-wider block">
                    ONE-ON-ONE WITH INTERVIEWING OFFICER (IO)
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)] font-sans">
                    SSB Personal Interview &amp; PIQ Cross-Check
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] text-xs font-mono font-semibold self-start sm:self-auto">
                  <Clock className="w-3.5 h-3.5" />
                  <span>45 – 90 MINUTES</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed font-sans">
                A 45 to 90-minute conversation with the President or Deputy President of the board. Almost all questions stem directly from your <strong>PIQ Form (Personal Information Questionnaire)</strong> across these five rapid-fire cycles:
              </p>

              <div className="space-y-2.5 text-xs text-[var(--fg-secondary)] font-sans">
                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                  <strong className="text-[var(--fg-primary)] block font-bold mb-0.5">1. Education &amp; Academic Track</strong>
                  <span className="text-[11px] text-[var(--fg-muted)]">Marks from 10th to graduation, reasons for drops or jumps, favourite subjects, teachers, and sports/NCC roles.</span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                  <strong className="text-[var(--fg-primary)] block font-bold mb-0.5">2. Family &amp; Home Responsibilities</strong>
                  <span className="text-[11px] text-[var(--fg-muted)]">Relationship with parents and siblings, how you spend pocket money, and how you handle responsibilities at home.</span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                  <strong className="text-[var(--fg-primary)] block font-bold mb-0.5">3. Friends, Hobbies &amp; Daily Routine</strong>
                  <span className="text-[11px] text-[var(--fg-muted)]">Types of friends you get along with, spare-time interests, and depth of knowledge in hobbies you listed in your PIQ.</span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                  <strong className="text-[var(--fg-primary)] block font-bold mb-0.5">4. Current Affairs &amp; Defence Knowledge</strong>
                  <span className="text-[11px] text-[var(--fg-muted)]">National and international news, Armed Forces commands and ranks, and basics related to your preferred service.</span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                  <strong className="text-[var(--fg-primary)] block font-bold mb-0.5">5. Self-Awareness &amp; Career Goals</strong>
                  <span className="text-[11px] text-[var(--fg-muted)]">Why you want to join the forces, strengths, weak areas you are improving, and realistic backup options.</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--canvas-border-subtle)] text-xs font-mono text-[var(--gold-accent)]">
                What Assessors Check: Honesty, clarity about your own life, calmness under follow-up questions, and sense of responsibility.
              </div>
            </div>
          </div>

          <StageConnector height={56} label="Day 5 Conference" />

          {/* STAGE 5: DAY 05 — CONFERENCE & RECOMMENDATION */}
          <div className="relative max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 shadow-sm font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <Award className="w-4 h-4" />
                <span>DAY 5: FINAL CONFERENCE &amp; SSB RESULT</span>
              </div>
            </div>

            <div className="hud-corner rounded-2xl border-2 border-emerald-500/60 bg-[var(--canvas-surface)] p-6 sm:p-8 shadow-md space-y-5 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--canvas-border-subtle)] pb-4">
                <div>
                  <span className="text-[10px] font-mono text-emerald-500 font-bold uppercase tracking-wider block">
                    FINAL SELECTION BOARD REVIEW
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)] font-sans">
                    Board Conference &amp; Final Recommendation
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-bold border border-emerald-500/30 self-start sm:self-auto">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>FINAL RESULT</span>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed font-sans">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>Full Board Sitting:</strong> The President, Psychologist, GTOs, and Interviewing Officers sit together in service uniform around the conference room.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>1–5 Minute Candidate Talk:</strong> You walk in for a brief closing chat about your stay at the board, or a couple of clarification questions if you are a borderline case.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>15 OLQ Comparison:</strong> All three assessors combine their independent scores across the 15 Officer Like Qualities.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>Recommended Chest Numbers Announced:</strong> The officer announces the chest numbers cleared for recommendation. Recommended candidates stay back for medicals (SMB), followed by the All-India Merit List.
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] flex flex-col sm:flex-row items-center justify-between text-xs font-mono gap-3">
                <span className="text-[var(--fg-muted)]">Next After SSB Recommendation:</span>
                <span className="text-emerald-500 font-bold">
                  Medical Board (SMB) → Merit List → NDA / IMA / OTA / AFA / INA
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
