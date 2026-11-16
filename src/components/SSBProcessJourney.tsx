"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { 
  MapPin, 
  FileText, 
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
  Clock,
  Layers
} from "lucide-react";
import Link from "next/link";

/**
 * Reusable vertical conduit connector between serial milestones.
 * Cleanly drawn in its own dedicated space so it NEVER overlaps text.
 */
function VerticalConduit({ height = 70, label }: { height?: number; label?: string }) {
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
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll inside the journey container for smooth ambient effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="ssb-journey"
      ref={containerRef}
      className="relative py-20 sm:py-28 lg:py-36 bg-[var(--canvas-bg)] text-[var(--fg-primary)] font-sans border-b border-[var(--canvas-border)] overflow-hidden"
    >
      {/* Background Subtle Radar Grid */}
      <div className="absolute inset-0 bg-military-grid opacity-35 pointer-events-none" />

      {/* Glow Orbs along the path */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[var(--primary-glow)] rounded-full blur-[200px] pointer-events-none -z-10" />
      <div className="absolute top-2/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[var(--gold-accent)]/5 rounded-full blur-[220px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] border border-[var(--service-badge-border)] shadow-xs">
            <Activity className="w-3.5 h-3.5 animate-pulse text-[var(--primary-accent)]" />
            <span>Master Selection Pipeline</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--fg-primary)] font-sans">
            The Complete{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary-accent)] to-[var(--gold-accent)]">
              5-Day SSB Process
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--fg-secondary)] max-w-2xl mx-auto leading-relaxed font-sans">
            Trace the complete timeline from reporting at the selection centre gates to the final board conference. 
            At Day 1, review the two parallel screening pathways before the process converges into Stage-2 testing.
          </p>
        </div>

        {/* ============================================================== */}
        {/* TIMELINE CONDUIT FLOW                                          */}
        {/* ============================================================== */}
        <div className="space-y-0">

          {/* ============================================================ */}
          {/* STAGE 0: DAY 00 — ARRIVAL & REPORTING                        */}
          {/* ============================================================ */}
          <div className="relative max-w-4xl mx-auto">
            
            {/* Milestone Badge Header */}
            <div className="flex items-center justify-center mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--canvas-surface)] border border-[var(--canvas-border)] shadow-sm font-mono text-xs font-bold text-[var(--primary-accent)]">
                <MapPin className="w-3.5 h-3.5" />
                <span>DAY 00: ARRIVAL, REPORTING & DOCUMENT VERIFICATION</span>
              </div>
            </div>

            {/* Stage Card */}
            <div className="hud-corner rounded-2xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--canvas-border-subtle)] pb-4">
                <div>
                  <span className="text-[10px] font-mono text-[var(--fg-muted)] uppercase tracking-wider block">
                    RECEPTION PHASE
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)]">
                    Movement Control Office (MCO) & Gate Reporting
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] text-xs font-mono font-semibold self-start sm:self-auto">
                  <Clock className="w-3.5 h-3.5" />
                  <span>06:30 - 10:00 HRS</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed font-sans">
                Candidates report at the designated Movement Control Office (MCO) at the railway station or directly at the Selection Centre reception (e.g. Prayagraj, Bhopal, Bengaluru, Kapurthala, Gandhinagar, Varanasi, Dehradun, Coimbatore, Visakhapatnam, Kolkata).
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
                <div className="p-3.5 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1.5">
                  <span className="text-xs font-bold text-[var(--fg-primary)] block">
                    1. Document Verification
                  </span>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">
                    Original educational mark sheets, degree certificates, call letters, and identity cards are verified by administrative staff.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1.5">
                  <span className="text-xs font-bold text-[var(--fg-primary)] block">
                    2. Temporary Chest Numbers
                  </span>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">
                    Testing chest numbers are allotted randomly. From this point on, candidates are identified exclusively by chest numbers.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1.5">
                  <span className="text-xs font-bold text-[var(--fg-primary)] block">
                    3. Opening Briefing
                  </span>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">
                    Briefing by the Joint Director or Technical Officer detailing board rules, honor code, conduct, and electronic device surrender.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--canvas-border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono text-[var(--fg-muted)] gap-2">
                <span>Assessor Presence: Administrative Only (No psychological marking)</span>
                <span className="text-[var(--gold-accent)] font-semibold">Stage-1 Battery Prepared</span>
              </div>
            </div>

          </div>

          {/* ============================================================ */}
          {/* FLOWING CONDUIT: DAY 00 -> DAY 01                            */}
          {/* ============================================================ */}
          <VerticalConduit height={60} label="Transition to Stage-1" />

          {/* ============================================================ */}
          {/* STAGE 1: DAY 01 — THE STAGE-1 SCREENING BATTERY (BIFURCATED) */}
          {/* ============================================================ */}
          <div className="relative">
            
            {/* Splitter Hub Card (Cleanly positioned ABOVE the fork) */}
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center justify-center mb-3">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--gold-accent)]/15 border border-[var(--gold-accent)]/30 font-mono text-xs font-bold text-[var(--gold-accent)] shadow-xs">
                  <GitBranch className="w-4 h-4" />
                  <span>DAY 01: STAGE-1 SCREENING BATTERY</span>
                </div>
              </div>

              <div className="text-center space-y-2 p-5 rounded-2xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] shadow-xs">
                <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)] font-sans">
                  The Dual-Pathway Screening System
                </h3>
                <p className="text-xs sm:text-sm text-[var(--fg-secondary)] max-w-xl mx-auto leading-relaxed font-sans">
                  Candidates undertake either the <strong>Active Operational Standard</strong> (followed across all Selection Centres) or the <strong>New Computerised Battery</strong> (administered in select trial computer labs). Both evaluate cognitive and behavioral baseline before Stage-2.
                </p>
              </div>
            </div>

            {/* DEDICATED SVG CONNECTOR: Cleanly forks from Splitter Hub into the 2 Cards */}
            <div className="hidden lg:block w-full h-16 pointer-events-none my-1">
              <svg className="w-full h-full" viewBox="0 0 1000 64" preserveAspectRatio="none">
                {/* Branch Left */}
                <path
                  d="M 500,0 C 500,32 260,32 260,64"
                  fill="none"
                  stroke="var(--primary-accent)"
                  strokeWidth="2.5"
                  className="opacity-80"
                />
                {/* Branch Right */}
                <path
                  d="M 500,0 C 500,32 740,32 740,64"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  className="opacity-80"
                />
                {/* Visual Connection Nodes */}
                <circle cx="500" cy="2" r="5" fill="var(--gold-accent)" />
                <circle cx="260" cy="62" r="4.5" fill="var(--primary-accent)" />
                <circle cx="740" cy="62" r="4.5" fill="#10b981" />
              </svg>
            </div>

            {/* Dual Parallel Branch Cards (Side-by-Side on Desktop, Stacked on Mobile) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch pt-3 lg:pt-0">
              
              {/* BRANCH A: ACTIVE OPERATIONAL LEGACY STANDARD */}
              <div className="hud-corner rounded-2xl border-2 border-[var(--primary-accent)]/50 bg-[var(--canvas-surface)] p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  
                  {/* Card Header */}
                  <div className="flex items-center justify-between border-b border-[var(--canvas-border-subtle)] pb-3.5">
                    <div>
                      <span className="text-[10px] font-mono text-[var(--primary-accent)] font-bold uppercase tracking-wider block">
                        PATHWAY A • ACTIVE OPERATIONAL STANDARD
                      </span>
                      <h4 className="text-lg sm:text-xl font-extrabold text-[var(--fg-primary)] font-sans">
                        Operational Standard: OIR + PPDT
                      </h4>
                    </div>
                    <span className="text-[9px] font-mono font-bold px-2.5 py-1 rounded-full bg-[var(--primary-accent)]/10 text-[var(--primary-accent)] border border-[var(--primary-accent)]/30">
                      ALL BOARDS
                    </span>
                  </div>

                  <p className="text-xs text-[var(--fg-secondary)] leading-relaxed font-sans">
                    Administered across Army, Navy, and Air Force Selection Boards. Combines paper booklet cognitive testing with picture perception and group story discussion.
                  </p>

                  {/* Subtest 1: OIR */}
                  <div className="p-4 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface-subtle)] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--fg-primary)] flex items-center gap-1.5">
                        <Terminal className="w-4 h-4 text-[var(--primary-accent)]" />
                        <span>Part 1: Officer Intelligence Rating (OIR)</span>
                      </span>
                      <span className="text-[10px] font-mono text-[var(--primary-accent)] font-semibold">
                        2 Booklets • 40-50 Qs Each
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--fg-secondary)] leading-relaxed font-sans">
                      Two separate printed booklets (Verbal Reasoning and Non-Verbal Spatial Series) with strict 17–30 minute booklet time limits. Establishes your official <strong>DIPR OIR Rating (1 to 5)</strong>.
                    </p>
                    <div className="text-[10px] font-mono text-[var(--fg-muted)] flex items-center gap-2 flex-wrap">
                      <span className="px-1.5 py-0.5 rounded bg-[var(--canvas-surface)] border border-[var(--canvas-border)]">OIR-1: Outstanding</span>
                      <span className="px-1.5 py-0.5 rounded bg-[var(--canvas-surface)] border border-[var(--canvas-border)]">OIR-2: Above Average</span>
                      <span className="px-1.5 py-0.5 rounded bg-[var(--canvas-surface)] border border-[var(--canvas-border)]">OIR-5: Below Average</span>
                    </div>
                  </div>

                  {/* Subtest 2: PPDT */}
                  <div className="p-4 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface-subtle)] space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--fg-primary)] flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-[var(--gold-accent)]" />
                        <span>Part 2: Picture Perception & Discussion (PPDT)</span>
                      </span>
                      <span className="text-[10px] font-mono text-[var(--gold-accent)] font-semibold">
                        30s View + 4m Story + Narration + GD
                      </span>
                    </div>
                    
                    <div className="space-y-1.5 text-[11px] text-[var(--fg-secondary)] font-sans">
                      <p>• <strong>Observation:</strong> 30 seconds viewing an ambiguous, hazy picture on screen.</p>
                      <p>• <strong>Detailing:</strong> 1 minute to mark characters (age, sex, mood) and write the main action.</p>
                      <p>• <strong>Story Writing:</strong> 4 minutes to write a complete constructive story (Past context, current action, realistic outcome).</p>
                      <p>• <strong>Individual Narration:</strong> 1 minute individual narration before the 3 assessors (Psychologist, GTO, Interviewing Officer).</p>
                      <p>• <strong>Group Discussion:</strong> 10–15 minutes discussion with your chest group to build a common consensus story.</p>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[var(--canvas-surface)] border border-[var(--gold-accent)]/30 text-[10px] text-[var(--gold-accent)] font-medium">
                      <strong>Assessor Principle:</strong> No perspective or theme is right or wrong. Assessors strictly evaluate how constructively you think, organize solutions, and collaborate with your group under pressure.
                    </div>
                  </div>

                </div>

                <Link
                  href="/screening/oir"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[var(--primary-accent)] hover:bg-[var(--primary-hover)] text-white text-xs font-mono font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  <span>Practice OIR & PPDT Simulators</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* BRANCH B: NEW COMPUTERISED BATTERY (DIPR) */}
              <div className="hud-corner rounded-2xl border-2 border-emerald-500/50 bg-[var(--canvas-surface)] p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  
                  {/* Card Header */}
                  <div className="flex items-center justify-between border-b border-[var(--canvas-border-subtle)] pb-3.5">
                    <div>
                      <span className="text-[10px] font-mono text-emerald-500 font-bold uppercase tracking-wider block">
                        PATHWAY B • DE NOVO DIGITAL BATTERY
                      </span>
                      <h4 className="text-lg sm:text-xl font-extrabold text-[var(--fg-primary)] font-sans">
                        Digital Battery: CSSS + OPAM
                      </h4>
                    </div>
                    <span className="text-[9px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/30">
                      TRIAL LABS
                    </span>
                  </div>

                  <p className="text-xs text-[var(--fg-secondary)] leading-relaxed font-sans">
                    Developed by the Defence Institute of Psychological Research (DRDO). Administered on computer terminals in select trial labs (e.g. 1 AFSB, 24 SSB) for algorithmic baseline evaluation.
                  </p>

                  {/* Subtest 1: CSSS */}
                  <div className="p-4 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface-subtle)] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--fg-primary)] flex items-center gap-1.5">
                        <Zap className="w-4 h-4 text-emerald-500" />
                        <span>Part 1: CSSS Cognitive Engine</span>
                      </span>
                      <span className="text-[10px] font-mono text-emerald-500 font-semibold">
                        ~70 Qs • 16-30s Micro-Timers
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--fg-secondary)] leading-relaxed font-sans">
                      Computer-based testing with strict countdown timers and <strong>zero backtracking</strong>. Tests working memory flash matrices, headphone acoustic discrimination (pitch pairs & NATO callouts), spatial net folding, and perceptual speed.
                    </p>
                    <div className="text-[10px] font-mono text-[var(--fg-muted)] flex items-center gap-2 flex-wrap">
                      <span className="px-1.5 py-0.5 rounded bg-[var(--canvas-surface)] border border-[var(--canvas-border)]">Headphones Mandatory</span>
                      <span className="px-1.5 py-0.5 rounded bg-[var(--canvas-surface)] border border-[var(--canvas-border)]">Auto-Advance on 00:00s</span>
                    </div>
                  </div>

                  {/* Subtest 2: OPAM */}
                  <div className="p-4 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface-subtle)] space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--fg-primary)] flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-emerald-500" />
                        <span>Part 2: OPAM Psychometric Measure</span>
                      </span>
                      <span className="text-[10px] font-mono text-emerald-500 font-semibold">
                        ~120 Items • 20s Paced Tempo
                      </span>
                    </div>
                    
                    <div className="space-y-1.5 text-[11px] text-[var(--fg-secondary)] font-sans">
                      <p>• <strong>15 OLQ Assessment:</strong> Rapid self-administered behavioral items evaluating leadership, adaptability, and dynamic stamina.</p>
                      <p>• <strong>Forced-Choice Dilemmas:</strong> Paired statements comparing positive traits to assess real behavioral trade-offs.</p>
                      <p>• <strong>Lie Scale (Social Desirability):</strong> Embedded checks to catch coached or artificially perfect answers.</p>
                      <p>• <strong>Paired Consistency Twins:</strong> Inversely phrased questions across time intervals to calculate internal truthfulness.</p>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[var(--canvas-surface)] border border-emerald-500/30 text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                      <strong>Assessor Principle:</strong> Measures raw cognitive processing velocity under high cognitive workload and builds an objective behavioral profile free from language accent bias.
                    </div>
                  </div>

                </div>

                <Link
                  href="/screening/csss"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-mono font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  <span>Launch CSSS & OPAM Trial Battery</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>

            {/* DEDICATED SVG CONNECTOR: Cleanly converges from the 2 Cards into the Screen-In Gate */}
            <div className="hidden lg:block w-full h-16 pointer-events-none my-1">
              <svg className="w-full h-full" viewBox="0 0 1000 64" preserveAspectRatio="none">
                {/* Branch Left Converging to Center */}
                <path
                  d="M 260,0 C 260,32 500,32 500,64"
                  fill="none"
                  stroke="var(--primary-accent)"
                  strokeWidth="2.5"
                  className="opacity-80"
                />
                {/* Branch Right Converging to Center */}
                <path
                  d="M 740,0 C 740,32 500,32 500,64"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  className="opacity-80"
                />
                {/* Nodes */}
                <circle cx="260" cy="2" r="4.5" fill="var(--primary-accent)" />
                <circle cx="740" cy="2" r="4.5" fill="#10b981" />
                <circle cx="500" cy="62" r="5" fill="emerald-500" />
              </svg>
            </div>

            {/* THE CONVERGENCE GATE: THE SCREEN-IN JUNCTION */}
            <div className="max-w-2xl mx-auto pt-3 lg:pt-0">
              <div className="p-5 sm:p-6 rounded-2xl border-2 border-emerald-500/40 bg-[var(--canvas-surface)] shadow-sm text-center space-y-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold uppercase tracking-wider">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>CONVERGENCE GATE • 13:00 - 14:00 HRS</span>
                </div>
                
                <h4 className="text-lg sm:text-xl font-extrabold text-[var(--fg-primary)] font-sans">
                  The Stage-1 Screening Conference & Screen-In Call-Up
                </h4>

                <p className="text-xs text-[var(--fg-secondary)] leading-relaxed font-sans max-w-lg mx-auto">
                  Scores from either pathway converge. The Psychologist, Group Testing Officer, and Interviewing Officer hold the screening conference with OIR ratings. Recommended candidates are awarded their <strong>Permanent Stage-2 Chest Numbers</strong>. Screened-out candidates depart with travel allowance.
                </p>
              </div>
            </div>

          </div>

          {/* ============================================================ */}
          {/* FLOWING CONDUIT: STAGE 1 -> STAGE 2                          */}
          {/* ============================================================ */}
          <VerticalConduit height={60} label="Advancement to Stage-2" />

          {/* ============================================================ */}
          {/* STAGE 2: DAY 02 — PSYCHOLOGICAL ASSESSMENT SERIES            */}
          {/* ============================================================ */}
          <div className="relative max-w-4xl mx-auto">
            
            {/* Milestone Badge Header */}
            <div className="flex items-center justify-center mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--canvas-surface)] border border-[var(--canvas-border)] shadow-sm font-mono text-xs font-bold text-[var(--primary-accent)]">
                <BookOpen className="w-3.5 h-3.5" />
                <span>DAY 02: STAGE-2 PSYCHOLOGICAL ASSESSMENT</span>
              </div>
            </div>

            {/* Stage Card */}
            <div className="hud-corner rounded-2xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--canvas-border-subtle)] pb-4">
                <div>
                  <span className="text-[10px] font-mono text-[var(--fg-muted)] uppercase tracking-wider block">
                    STAGE-2 COGNITIVE & SUB-CONSCIOUS PROJECTION
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)] font-sans">
                    The 4 Classical Psychological Tests
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] text-xs font-mono font-semibold self-start sm:self-auto">
                  <Clock className="w-3.5 h-3.5" />
                  <span>07:00 - 10:30 HRS</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed font-sans">
                Conducted in complete silence inside the testing hall. The Psychologist never speaks directly to candidates during testing, evaluating your subconscious thought patterns through intense time compression that prevents rehearsed answers.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div className="p-3.5 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-xs text-[var(--fg-primary)]">
                    <span>1. TAT (Thematic Apperception)</span>
                    <span className="text-[10px] font-mono text-[var(--primary-accent)]">11 Slides + 1 Blank</span>
                  </div>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed font-sans">
                    11 ambiguous picture slides (30s viewing + 4 min writing each) plus 1 blank slide where you write a self-conceived personal story reflecting inner values and aspirations.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-xs text-[var(--fg-primary)]">
                    <span>2. WAT (Word Association)</span>
                    <span className="text-[10px] font-mono text-[var(--primary-accent)]">60 Words • 15s / Word</span>
                  </div>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed font-sans">
                    60 rapid-fire English words displayed consecutively for exactly 15 seconds each. You write the immediate, spontaneous constructive thought that comes to mind.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-xs text-[var(--fg-primary)]">
                    <span>3. SRT (Situation Reaction)</span>
                    <span className="text-[10px] font-mono text-[var(--primary-accent)]">60 Scenarios • 30 Mins</span>
                  </div>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed font-sans">
                    60 practical life, social, and military dilemmas in a printed booklet. You must solve 60 situations in 30 minutes (30s per reaction) demonstrating practical resourcefulness.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-xs text-[var(--fg-primary)]">
                    <span>4. SD (Self-Description)</span>
                    <span className="text-[10px] font-mono text-[var(--primary-accent)]">5 Paragraphs • 15 Mins</span>
                  </div>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed font-sans">
                    5 reflective perspectives: What Parents think, What Teachers/Superiors think, What Friends think, What I think of myself, and Qualities I want to improve.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--canvas-border-subtle)] text-xs font-mono text-[var(--gold-accent)]">
                Assessor Objective: Evaluates emotional stability, social maturity, practical intelligence, and self-consistency across all four batteries.
              </div>
            </div>

          </div>

          {/* ============================================================ */}
          {/* FLOWING CONDUIT: DAY 02 -> DAY 03 & 04                       */}
          {/* ============================================================ */}
          <VerticalConduit height={60} label="Advancement to Ground Tasks" />

          {/* ============================================================ */}
          {/* STAGE 3 & 4: DAY 03 & 04 — GTO GROUND TESTING SERIES         */}
          {/* ============================================================ */}
          <div className="relative max-w-4xl mx-auto">
            
            {/* Milestone Badge Header */}
            <div className="flex items-center justify-center mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--canvas-surface)] border border-[var(--canvas-border)] shadow-sm font-mono text-xs font-bold text-[var(--gold-accent)]">
                <Compass className="w-3.5 h-3.5" />
                <span>DAY 03 & 04: GROUP TESTING OFFICER (GTO) GROUND TASKS</span>
              </div>
            </div>

            {/* Stage Card */}
            <div className="hud-corner rounded-2xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--canvas-border-subtle)] pb-4">
                <div>
                  <span className="text-[10px] font-mono text-[var(--fg-muted)] uppercase tracking-wider block">
                    STAGE-2 OUTDOOR GROUND TESTING
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)] font-sans">
                    The 9 Practical Ground Tasks
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] text-xs font-mono font-semibold self-start sm:self-auto">
                  <Clock className="w-3.5 h-3.5" />
                  <span>DAY 03 & 04 FULL DAYS</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed font-sans">
                Conducted in white PT kit on the outdoor obstacle course. The Group Testing Officer (GTO) assesses you both as an organic team member and as a spontaneous leader navigating practical physical challenges.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">1. GD (Group Discussion)</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">2 rounds of 20 mins without a leader on current and social issues.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">2. GPE (Group Planning)</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">Sand-model tactical crisis management with time and resource calculations.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">3. PGT (Progressive Group)</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">4 progressive outdoor obstacles using planks, ropes, and cantilever mechanics.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">4. HGT (Half Group Task)</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">Group halved to evaluate individual contribution without dominant voices.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">5. IOT (Individual Obstacles)</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">10 physical obstacles (Tiger Leap, Burma Bridge, Commando Walk) in 3 mins.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">6. Command Task</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">You act as Commander, choose 2 subordinates, and execute obstacle hurdles.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">7. Snake Race (GOR)</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">Inter-group obstacle race carrying a rolled tent with team war cries.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">8. Lecturette</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">3-minute impromptu talk on 1 of 4 topics with 3 minutes preparation.</p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1 sm:col-span-2 md:col-span-1">
                  <strong className="block text-xs font-bold text-[var(--fg-primary)]">9. FGT (Final Group Task)</strong>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">Full group reunites for one final complex obstacle before completion.</p>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--canvas-border-subtle)] text-xs font-mono text-[var(--gold-accent)]">
                Assessor Objective: Evaluates practical intelligence, teamwork, dynamic courage, and social effectiveness in physical field action.
              </div>
            </div>

          </div>

          {/* ============================================================ */}
          {/* FLOWING CONDUIT: DAY 03-04 -> PERSONAL INTERVIEW             */}
          {/* ============================================================ */}
          <VerticalConduit height={60} label="Parallel Evaluation Track" />

          {/* ============================================================ */}
          {/* PARALLEL TRACK: DAY 02 TO 04 — PERSONAL INTERVIEW            */}
          {/* ============================================================ */}
          <div className="relative max-w-4xl mx-auto">
            
            {/* Milestone Badge Header */}
            <div className="flex items-center justify-center mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--canvas-surface)] border border-[var(--canvas-border)] shadow-sm font-mono text-xs font-bold text-[var(--primary-accent)]">
                <UserCheck className="w-3.5 h-3.5 text-[var(--gold-accent)]" />
                <span>DAY 02 TO 04: PERSONAL INTERVIEW (PARALLEL TRACK)</span>
              </div>
            </div>

            {/* Stage Card */}
            <div className="hud-corner rounded-2xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--canvas-border-subtle)] pb-4">
                <div>
                  <span className="text-[10px] font-mono text-[var(--fg-muted)] uppercase tracking-wider block">
                    STAGE-2 ONE-ON-ONE DIALOGUE
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)] font-sans">
                    Interviewing Officer (IO) Chamber
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] text-xs font-mono font-semibold self-start sm:self-auto">
                  <Clock className="w-3.5 h-3.5" />
                  <span>45 - 90 MINUTES</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed font-sans">
                A structured one-on-one session with the Board President or Deputy President. The Interviewing Officer cross-examines your life record, intellectual depth, moral integrity, and social background based on your Personal Information Questionnaire (PIQ Form 107-A).
              </p>

              <div className="space-y-2.5 text-xs text-[var(--fg-secondary)] font-sans">
                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                  <strong className="text-[var(--fg-primary)] block font-bold mb-0.5">CIQ 1: Academic Trajectory & Performance</strong>
                  <span className="text-[11px] text-[var(--fg-muted)]">Percentage rise/fall from 10th to graduation, subjects liked/disliked, favorite teachers, sports participated, competitive exams attempted.</span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                  <strong className="text-[var(--fg-primary)] block font-bold mb-0.5">CIQ 2: Family Relations & Domestic Management</strong>
                  <span className="text-[11px] text-[var(--fg-muted)]">Relationship with parents and siblings, occupation details, pocket money allocation, financial planning, resolving household disagreements.</span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                  <strong className="text-[var(--fg-primary)] block font-bold mb-0.5">CIQ 3: Friends & Social Interactions</strong>
                  <span className="text-[11px] text-[var(--fg-muted)]">Type of friends preferred, peer qualities admired, shared leisure activities, how disagreements with friends were resolved.</span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                  <strong className="text-[var(--fg-primary)] block font-bold mb-0.5">CIQ 4: General Awareness & Defense Knowledge</strong>
                  <span className="text-[11px] text-[var(--fg-muted)]">International geopolitics, national socioeconomic issues, Armed Forces weapon systems, ranks, commands, and defense structure.</span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                  <strong className="text-[var(--fg-primary)] block font-bold mb-0.5">CIQ 5: Self-Awareness & Motivation</strong>
                  <span className="text-[11px] text-[var(--fg-muted)]">Authentic reasons for choosing defense forces, personal strengths, weaknesses actively worked upon, and backup career plans.</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--canvas-border-subtle)] text-xs font-mono text-[var(--gold-accent)]">
                Assessor Objective: Evaluates authenticity, emotional maturity, moral courage, clarity of thought, and depth of personal life record.
              </div>
            </div>

          </div>

          {/* ============================================================ */}
          {/* FLOWING CONDUIT: PERSONAL INTERVIEW -> DAY 05                */}
          {/* ============================================================ */}
          <VerticalConduit height={60} label="Advancement to Final Conference" />

          {/* ============================================================ */}
          {/* STAGE 5: DAY 05 — THE FINAL BOARD CONFERENCE & RECOMMENDATION*/}
          {/* ============================================================ */}
          <div className="relative max-w-4xl mx-auto">
            
            {/* Milestone Badge Header */}
            <div className="flex items-center justify-center mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 shadow-sm font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <Award className="w-4 h-4" />
                <span>DAY 05: THE FINAL BOARD CONFERENCE & RECOMMENDATION</span>
              </div>
            </div>

            {/* Grand Finale Card */}
            <div className="hud-corner rounded-2xl border-2 border-emerald-500/60 bg-[var(--canvas-surface)] p-6 sm:p-8 shadow-md space-y-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--canvas-border-subtle)] pb-4">
                <div>
                  <span className="text-[10px] font-mono text-emerald-500 font-bold uppercase tracking-wider block">
                    FINAL ASSESSMENT SYNTHESIS
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)] font-sans">
                    The Grand Assembly & Recommendation Verdict
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-bold border border-emerald-500/30 self-start sm:self-auto">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>FINAL VERDICT</span>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed font-sans">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>Uniformed Board Assembly:</strong> All assessors (President, Psychologist, GTOs, Technical Officers) sit in formal service dress uniform around the conference table.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>Candidate Interaction (1 to 5 Minutes):</strong> The candidate enters, salutes the President, and answers brief questions regarding their stay, food, or border-case clarification questions.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>Cross-Matching the 15 OLQs:</strong> The independent evaluations from the Psychologist, Interviewing Officer, and Group Testing Officer are compared. When the candidate meets required factor thresholds, recommendation is confirmed.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>The Plus Sign (+) Earned:</strong> The Technical Officer reads out the recommended chest numbers. Recommended candidates proceed immediately to the Special Medical Board (SMB).
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] flex flex-col sm:flex-row items-center justify-between text-xs font-mono gap-3">
                <span className="text-[var(--fg-muted)]">Onward Progression:</span>
                <span className="text-emerald-500 font-bold">
                  Special Medical Board (SMB) → All-India Merit List → Academy Joining
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
