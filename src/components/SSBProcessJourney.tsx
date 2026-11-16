"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { 
  ShieldCheck, 
  MapPin, 
  FileText, 
  Terminal, 
  Sparkles, 
  BookOpen, 
  Compass, 
  UserCheck, 
  Award, 
  CheckCircle2, 
  Clock, 
  Zap, 
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Split,
  GitBranch,
  Layers,
  HelpCircle,
  Eye,
  Activity,
  Target,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

export default function SSBProcessJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll inside the journey container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    restDelta: 0.001,
  });

  // State to toggle deep tactical explanations for each phase
  const [expandedSection, setExpandedSection] = useState<string | null>("screening");

  const toggleExpand = (id: string) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-24 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] border border-[var(--service-badge-border)] shadow-xs">
            <Activity className="w-3.5 h-3.5 animate-pulse text-[var(--primary-accent)]" />
            <span>The Master Operational Blueprint</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--fg-primary)]">
            How You Are Evaluated Across{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary-accent)] to-[var(--gold-accent)]">
              All 5 Days
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--fg-secondary)] max-w-2xl mx-auto leading-relaxed">
            Follow the central conduit down the timeline. At Day 1 Screening, see how the selection bifurcates between the active operational legacy standard and the new DIPR computerised battery before converging toward recommendation.
          </p>

          {/* Flowing Indicator Legend */}
          <div className="pt-2 flex items-center justify-center gap-4 text-xs font-mono text-[var(--fg-muted)]">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--primary-accent)] shadow-xs" />
              <span>Flowing Vein Conduit</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--gold-accent)] shadow-xs" />
              <span>Screening Bifurcation</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-xs" />
              <span>Recommendation Node</span>
            </span>
          </div>
        </div>

        {/* ============================================================== */}
        {/* TIMELINE WRAPPER WITH FLOWING VEIN                              */}
        {/* ============================================================== */}
        <div className="relative">

          {/* Desktop Central Flowing Vein (Hidden on mobile for clean responsive card stacking) */}
          <div className="hidden lg:block absolute left-1/2 top-10 bottom-10 w-1 -translate-x-1/2 pointer-events-none z-0">
            {/* Background inactive track */}
            <div className="w-full h-full bg-[var(--canvas-border)]/50 rounded-full" />
            
            {/* Active animated flowing vein driven by scroll */}
            <motion.div
              style={{ scaleY: smoothProgress, transformOrigin: "top" }}
              className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[var(--primary-accent)] via-[var(--gold-accent)] to-emerald-500 rounded-full shadow-[0_0_12px_var(--primary-accent)]"
            />
          </div>

          <div className="space-y-20 sm:space-y-28 lg:space-y-36">

            {/* ============================================================ */}
            {/* STAGE 0: ARRIVAL, REPORTING & DOCUMENT VERIFICATION          */}
            {/* ============================================================ */}
            <div className="relative">
              {/* Central Node Badge (Desktop) */}
              <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-6 w-10 h-10 rounded-full bg-[var(--canvas-surface)] border-2 border-[var(--primary-accent)] items-center justify-center text-[var(--primary-accent)] shadow-md z-10 font-mono text-xs font-bold">
                00
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left: Summary Card */}
                <div className="lg:col-span-5 lg:text-right space-y-3">
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border)] text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--primary-accent)]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>DAY 00: REPORTING & INDUCTION</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)]">
                    Arrival, Document Verification & Chest Numbers
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed">
                    Candidates report at the designated Movement Control Office (MCO) at the railway station or directly at the Selection Centre gate (Prayagraj, Bhopal, Bengaluru, Kapurthala, Gandhinagar, Varanasi, Dehradun, Coimbatore, Visakhapatnam, Kolkata).
                  </p>
                </div>

                {/* Empty Spacer for middle line */}
                <div className="hidden lg:block lg:col-span-2" />

                {/* Right: Technical Breakdown */}
                <div className="lg:col-span-5">
                  <div className="hud-corner rounded-2xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] p-5 sm:p-6 shadow-sm space-y-4">
                    <div className="flex items-center justify-between border-b border-[var(--canvas-border-subtle)] pb-3">
                      <span className="text-xs font-mono font-bold text-[var(--fg-primary)] flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[var(--primary-accent)]" />
                        <span>Reception & Briefing Phase</span>
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] font-semibold">
                        06:30 - 10:00 HRS
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs text-[var(--fg-secondary)] font-sans">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>
                          <strong>Document Scrutiny:</strong> Original 10th & 12th mark sheets, degree certificates, call-up letter, Aadhaar card, and specific entry credentials verified by the technical staff.
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>
                          <strong>Allotment of Chest Numbers:</strong> Temporary Stage-1 testing chest numbers allocated randomly. From this moment onwards, candidates are addressed exclusively by their chest numbers.
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>
                          <strong>Opening Address by Board Joint Director:</strong> Rules of engagement, honour code, strict electronic device surrenders, and board hospitality briefing.
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[var(--canvas-border-subtle)] text-[11px] font-mono text-[var(--fg-muted)] flex items-center justify-between">
                      <span>Assessor Presence: None (Administrative Only)</span>
                      <span className="text-[var(--gold-accent)] font-semibold">Stage-1 Ready</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ============================================================ */}
            {/* STAGE 1: THE BIFURCATED SCREENING (SPLIT FLOW)               */}
            {/* ============================================================ */}
            <div className="relative pt-6">
              
              {/* Bifurcation Node Indicator (Desktop) */}
              <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 -top-4 w-12 h-12 rounded-full bg-[var(--canvas-surface)] border-2 border-[var(--gold-accent)] items-center justify-center text-[var(--gold-accent)] shadow-lg z-20 font-mono text-xs font-bold">
                <Split className="w-5 h-5 animate-pulse" />
              </div>

              {/* Central Bifurcation Callout Banner */}
              <div className="max-w-2xl mx-auto text-center mb-10 space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[var(--gold-accent)]/15 text-[var(--gold-accent)] border border-[var(--gold-accent)]/30">
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>DAY 01: STAGE-1 SCREENING BATTERY (BIFURCATED PATHWAY)</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--fg-primary)]">
                  The Dual-Battery Screening Fork
                </h3>
                <p className="text-xs sm:text-sm text-[var(--fg-secondary)] max-w-xl mx-auto">
                  Depending on your specific Selection Centre and trial batch, you will undergo either the active operational legacy standard or the new DRDO/DIPR computerised battery. Both filter ~60–80% of candidates on Day 1.
                </p>
              </div>

              {/* Desktop Branching SVG Veins */}
              <div className="hidden lg:block absolute inset-0 pointer-events-none z-0">
                <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <defs>
                    <linearGradient id="splitGradientLeft" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="var(--gold-accent)" stopOpacity="0.8" />
                      <stop offset="30%" stopColor="var(--primary-accent)" stopOpacity="0.9" />
                      <stop offset="70%" stopColor="var(--primary-accent)" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.9" />
                    </linearGradient>
                    <linearGradient id="splitGradientRight" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="var(--gold-accent)" stopOpacity="0.8" />
                      <stop offset="30%" stopColor="#10b981" stopOpacity="0.9" />
                      <stop offset="70%" stopColor="#10b981" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.9" />
                    </linearGradient>
                  </defs>
                  {/* Left Branch */}
                  <path
                    d="M 50,2 C 50,8 25,8 25,16 L 25,84 C 25,92 50,92 50,98"
                    fill="none"
                    stroke="url(#splitGradientLeft)"
                    strokeWidth="0.8"
                    strokeDasharray="2,2"
                    className="opacity-70"
                  />
                  {/* Right Branch */}
                  <path
                    d="M 50,2 C 50,8 75,8 75,16 L 75,84 C 75,92 50,92 50,98"
                    fill="none"
                    stroke="url(#splitGradientRight)"
                    strokeWidth="0.8"
                    strokeDasharray="2,2"
                    className="opacity-70"
                  />
                </svg>
              </div>

              {/* Dual Parallel Branches Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch relative z-10">
                
                {/* BRANCH A: ACTIVE OPERATIONAL LEGACY STANDARD */}
                <div className="hud-corner rounded-2xl border-2 border-[var(--primary-accent)]/40 bg-[var(--canvas-surface)] p-6 sm:p-7 shadow-md flex flex-col justify-between space-y-6 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-[var(--primary-accent)]/5 rounded-full blur-2xl pointer-events-none" />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[var(--canvas-border)] pb-3">
                      <div>
                        <span className="text-[10px] font-mono text-[var(--primary-accent)] font-bold uppercase tracking-wider block">
                          BRANCH A • OPERATIONAL STANDARD
                        </span>
                        <h4 className="text-lg sm:text-xl font-extrabold text-[var(--fg-primary)]">
                          Legacy Screening System (OIR + PPDT)
                        </h4>
                      </div>
                      <span className="text-[9px] font-mono font-bold px-2.5 py-1 rounded-full bg-[var(--primary-accent)]/10 text-[var(--primary-accent)] border border-[var(--primary-accent)]/30">
                        ALL BOARDS
                      </span>
                    </div>

                    <p className="text-xs text-[var(--fg-secondary)] leading-relaxed">
                      Followed at all army, navy, and air force boards. Combines paper booklet cognitive screening with picture perception and high-stress group narration.
                    </p>

                    {/* Subtest A1: OIR */}
                    <div className="p-4 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface-subtle)] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[var(--fg-primary)] flex items-center gap-1.5">
                          <Terminal className="w-4 h-4 text-[var(--primary-accent)]" />
                          <span>1. Officer Intelligence Rating (OIR)</span>
                        </span>
                        <span className="text-[10px] font-mono text-[var(--primary-accent)] font-semibold">
                          2 Booklets • 40-50 Qs Each
                        </span>
                      </div>
                      <p className="text-[11px] text-[var(--fg-secondary)] leading-relaxed">
                        Strict 17–30 min paper booklets testing verbal analogies, syllogisms, coding-decoding, and non-verbal spatial cube/matrix series. Establishes your official <strong>DIPR OIR Rating (1 to 5)</strong>.
                      </p>
                      <div className="text-[10px] font-mono text-[var(--fg-muted)] flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded bg-[var(--canvas-surface)] border border-[var(--canvas-border)]">OIR-1: Top 20%</span>
                        <span className="px-1.5 py-0.5 rounded bg-[var(--canvas-surface)] border border-[var(--canvas-border)]">OIR-2: Above Average</span>
                        <span className="px-1.5 py-0.5 rounded bg-[var(--canvas-surface)] border border-[var(--canvas-border)]">OIR-5: Vulnerable</span>
                      </div>
                    </div>

                    {/* Subtest A2: PPDT */}
                    <div className="p-4 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface-subtle)] space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[var(--fg-primary)] flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-[var(--gold-accent)]" />
                          <span>2. Picture Perception & Discussion (PPDT)</span>
                        </span>
                        <span className="text-[10px] font-mono text-[var(--gold-accent)] font-semibold">
                          30s + 4m + 1m Narration + GD
                        </span>
                      </div>
                      
                      <div className="space-y-2 text-[11px] text-[var(--fg-secondary)] font-sans">
                        <p>
                          <strong>30s Observation:</strong> Hazy, blurred slide flashed on screen.
                        </p>
                        <p>
                          <strong>1m Box Marking:</strong> Record character count, age, sex, mood, and central past/present action.
                        </p>
                        <p>
                          <strong>4m Individual Story:</strong> Write a realistic story (What led to the scene, what is currently happening, and the constructive outcome).
                        </p>
                        <p>
                          <strong>1m Individual Narration:</strong> Narrate fluently without looking at the 3 assessors (Psychologist, GTO, IO).
                        </p>
                        <p>
                          <strong>10-15m Group Discussion (GD):</strong> Chest group debates to formulate one common consensus group story.
                        </p>
                      </div>

                      <div className="p-2.5 rounded-lg bg-[var(--canvas-surface)] border border-[var(--gold-accent)]/30 text-[10px] text-[var(--gold-accent)] font-medium">
                        <strong>Assessor Motive:</strong> No story perspective is right or wrong. Assessors evaluate how you project subconscious thought, express ideas calmly under chaotic group pressure, and contribute to group consensus.
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/screening/oir"
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[var(--primary-accent)] hover:bg-[var(--primary-hover)] text-white text-xs font-mono font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
                  >
                    <span>Practice OIR & PPDT Simulators</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* BRANCH B: NEW DIPR COMPUTERISED SELECTION BATTERY */}
                <div className="hud-corner rounded-2xl border-2 border-emerald-500/40 bg-[var(--canvas-surface)] p-6 sm:p-7 shadow-md flex flex-col justify-between space-y-6 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[var(--canvas-border)] pb-3">
                      <div>
                        <span className="text-[10px] font-mono text-emerald-500 font-bold uppercase tracking-wider block">
                          BRANCH B • DE NOVO DIGITAL BATTERY
                        </span>
                        <h4 className="text-lg sm:text-xl font-extrabold text-[var(--fg-primary)]">
                          New DIPR System (CSSS + OPAM)
                        </h4>
                      </div>
                      <span className="text-[9px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/30">
                        DRDO / TRIAL LABS
                      </span>
                    </div>

                    <p className="text-xs text-[var(--fg-secondary)] leading-relaxed">
                      Developed by the Defence Institute of Psychological Research (DRDO). Administered in computerized selection labs (e.g. 1 AFSB, 24 SSB) to replace subjective debate chaos with algorithmic precision.
                    </p>

                    {/* Subtest B1: CSSS */}
                    <div className="p-4 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface-subtle)] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[var(--fg-primary)] flex items-center gap-1.5">
                          <Zap className="w-4 h-4 text-emerald-500" />
                          <span>1. CSSS Cognitive Battery</span>
                        </span>
                        <span className="text-[10px] font-mono text-emerald-500 font-semibold">
                          ~70 Qs • 16-30s Micro-Timers
                        </span>
                      </div>
                      <p className="text-[11px] text-[var(--fg-secondary)] leading-relaxed">
                        Terminal-based testing with strict countdown timers and <strong>zero backtracking</strong>. Tests working memory flash matrices, headphone audio discrimination (tone pairs & NATO callouts), spatial box net folding, and perceptual speed.
                      </p>
                      <div className="text-[10px] font-mono text-[var(--fg-muted)] flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded bg-[var(--canvas-surface)] border border-[var(--canvas-border)]">Headphones Required</span>
                        <span className="px-1.5 py-0.5 rounded bg-[var(--canvas-surface)] border border-[var(--canvas-border)]">Auto-Advance on 00:00</span>
                      </div>
                    </div>

                    {/* Subtest B2: OPAM */}
                    <div className="p-4 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface-subtle)] space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[var(--fg-primary)] flex items-center gap-1.5">
                          <Award className="w-4 h-4 text-emerald-500" />
                          <span>2. OPAM Psychometric Measure</span>
                        </span>
                        <span className="text-[10px] font-mono text-emerald-500 font-semibold">
                          ~120 Items • 20s Pacing
                        </span>
                      </div>
                      
                      <div className="space-y-2 text-[11px] text-[var(--fg-secondary)] font-sans">
                        <p>
                          <strong>15 OLQ Mapping:</strong> Rapid self-administered behavioral items measuring leadership, social adjustment, and dynamic effectiveness.
                        </p>
                        <p>
                          <strong>Forced-Choice Dilemmas:</strong> Pits positive traits against each other to evaluate instinctive behavioral trade-offs.
                        </p>
                        <p>
                          <strong>Lie Scale / Saint Trap:</strong> Flags artificially perfect answers (e.g. claiming you never get angry or never tell lies).
                        </p>
                        <p>
                          <strong>Paired Consistency Twins:</strong> Inversely phrased questions across time to calculate truthfulness score.
                        </p>
                      </div>

                      <div className="p-2.5 rounded-lg bg-[var(--canvas-surface)] border border-emerald-500/30 text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                        <strong>Assessor Motive:</strong> Measures raw cognitive processing velocity under high workload and builds an objective psychometric profile free from language accent bias.
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/screening/csss"
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-mono font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
                  >
                    <span>Launch CSSS & OPAM Trial Battery</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

              </div>

              {/* ============================================================ */}
              {/* RE-CONVERGENCE NODE: THE SCREEN-IN JUNCTION                  */}
              {/* ============================================================ */}
              <div className="mt-12 text-center relative">
                
                {/* Node icon (Desktop) */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 -top-6 w-12 h-12 rounded-full bg-[var(--canvas-surface)] border-2 border-emerald-500 items-center justify-center text-emerald-500 shadow-md z-20 font-mono text-xs font-bold">
                  <CheckCircle2 className="w-6 h-6 animate-pulse" />
                </div>

                <div className="max-w-xl mx-auto rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface-subtle)] p-4 sm:p-5 shadow-xs space-y-2">
                  <span className="text-[10px] font-mono font-bold text-emerald-500 uppercase tracking-wider block">
                    CONVERGENCE GATE • 13:00 - 14:00 HRS
                  </span>
                  <h4 className="text-base sm:text-lg font-extrabold text-[var(--fg-primary)]">
                    The Stage-1 Tri-Assessor Conference & Screen-In Callup
                  </h4>
                  <p className="text-xs text-[var(--fg-secondary)] leading-relaxed">
                    Scores from both branches converge. The Psychologist, GTO, and Interviewing Officer hold the screening conference with OIR ratings. Recommended candidates receive their <strong>Permanent Stage-2 Chest Numbers</strong>. Screened-out candidates depart with travel allowance.
                  </p>
                </div>
              </div>

            </div>

            {/* ============================================================ */}
            {/* STAGE 2: PSYCHOLOGY LABORATORY (MANSO VACHA)                 */}
            {/* ============================================================ */}
            <div className="relative pt-6">
              
              {/* Node Badge (Desktop) */}
              <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-6 w-10 h-10 rounded-full bg-[var(--canvas-surface)] border-2 border-[var(--primary-accent)] items-center justify-center text-[var(--primary-accent)] shadow-md z-10 font-mono text-xs font-bold">
                02
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left: Summary Card */}
                <div className="lg:col-span-5 lg:text-right space-y-3">
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border)] text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--primary-accent)]">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>DAY 02: PSYCHOLOGICAL TESTING</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)]">
                    Stage-2 Psychological Series (Manso Vacha)
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed">
                    Conducted in complete silence inside the psychological testing hall. The psychologist never interacts face-to-face with the candidate, evaluating subconscious projection through intense time pressure.
                  </p>
                </div>

                {/* Empty Spacer */}
                <div className="hidden lg:block lg:col-span-2" />

                {/* Right: Technical Breakdown */}
                <div className="lg:col-span-5">
                  <div className="hud-corner rounded-2xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] p-5 sm:p-6 shadow-sm space-y-4">
                    
                    <div className="flex items-center justify-between border-b border-[var(--canvas-border-subtle)] pb-3">
                      <span className="text-xs font-mono font-bold text-[var(--fg-primary)] flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-[var(--primary-accent)]" />
                        <span>The 4 Classical Psych Tests</span>
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] font-semibold">
                        07:00 - 10:30 HRS
                      </span>
                    </div>

                    <div className="space-y-3 text-xs text-[var(--fg-secondary)] font-sans">
                      <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                        <div className="flex items-center justify-between font-bold text-[var(--fg-primary)]">
                          <span>1. TAT (Thematic Apperception Test)</span>
                          <span className="text-[10px] font-mono text-[var(--primary-accent)]">11 Slides + 1 Blank</span>
                        </div>
                        <p className="text-[11px] text-[var(--fg-muted)]">
                          11 hazy slides (30s viewing + 4 min writing each) plus 1 completely blank slide where you write a self-conceived story reflecting your intrinsic life ambitions and values.
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                        <div className="flex items-center justify-between font-bold text-[var(--fg-primary)]">
                          <span>2. WAT (Word Association Test)</span>
                          <span className="text-[10px] font-mono text-[var(--primary-accent)]">60 Words • 15s / Word</span>
                        </div>
                        <p className="text-[11px] text-[var(--fg-muted)]">
                          60 rapid-fire English words displayed for exactly 15 seconds each. You write the first natural, constructive thought that enters your mind.
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                        <div className="flex items-center justify-between font-bold text-[var(--fg-primary)]">
                          <span>3. SRT (Situation Reaction Test)</span>
                          <span className="text-[10px] font-mono text-[var(--primary-accent)]">60 Scenarios • 30 Mins</span>
                        </div>
                        <p className="text-[11px] text-[var(--fg-muted)]">
                          60 practical life, social, and military dilemmas in a printed booklet. You must solve 60 situations in 30 minutes (30s per reaction) showing practical initiative.
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] space-y-1">
                        <div className="flex items-center justify-between font-bold text-[var(--fg-primary)]">
                          <span>4. SD (Self-Description Test)</span>
                          <span className="text-[10px] font-mono text-[var(--primary-accent)]">5 Paragraphs • 15 Mins</span>
                        </div>
                        <p className="text-[11px] text-[var(--fg-muted)]">
                          5 honest, reflective perspectives: What Parents think, What Teachers think, What Friends think, What I think of myself, and Qualities I want to improve.
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[var(--canvas-border-subtle)] text-[11px] font-mono text-[var(--gold-accent)]">
                      Assessor Metric: Evaluates depth of subconscious projection, emotional stability, and self-consistency across all 4 batteries.
                    </div>

                  </div>
                </div>

              </div>

            </div>

            {/* ============================================================ */}
            {/* STAGE 3 & 4: GTO GROUND SERIES (KARMANA)                     */}
            {/* ============================================================ */}
            <div className="relative pt-6">
              
              {/* Node Badge (Desktop) */}
              <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-6 w-10 h-10 rounded-full bg-[var(--canvas-surface)] border-2 border-[var(--primary-accent)] items-center justify-center text-[var(--primary-accent)] shadow-md z-10 font-mono text-xs font-bold">
                03
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left: Detailed GTO Tasks */}
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <div className="hud-corner rounded-2xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] p-5 sm:p-6 shadow-sm space-y-4">
                    
                    <div className="flex items-center justify-between border-b border-[var(--canvas-border-subtle)] pb-3">
                      <span className="text-xs font-mono font-bold text-[var(--fg-primary)] flex items-center gap-2">
                        <Compass className="w-4 h-4 text-[var(--gold-accent)]" />
                        <span>The 9 Outdoor Ground Tasks</span>
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] font-semibold">
                        DAY 03 & 04 FULL DAYS
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[var(--fg-secondary)]">
                      <div className="p-2.5 rounded-lg bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                        <strong className="block text-[var(--fg-primary)] font-bold text-[11px]">1. GD (Group Discussion)</strong>
                        <span className="text-[10px] text-[var(--fg-muted)]">2 rounds of 20 mins without a leader on current & social topics.</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                        <strong className="block text-[var(--fg-primary)] font-bold text-[11px]">2. GPE (Group Planning)</strong>
                        <span className="text-[10px] text-[var(--fg-muted)]">Sand-model tactical crisis management with time and resource calculations.</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                        <strong className="block text-[var(--fg-primary)] font-bold text-[11px]">3. PGT (Progressive Group)</strong>
                        <span className="text-[10px] text-[var(--fg-muted)]">4 progressive outdoor obstacles using planks, ropes, and cantilever physics.</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                        <strong className="block text-[var(--fg-primary)] font-bold text-[11px]">4. HGT (Half Group Task)</strong>
                        <span className="text-[10px] text-[var(--fg-muted)]">Group halved to evaluate individual initiative without dominant voices.</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                        <strong className="block text-[var(--fg-primary)] font-bold text-[11px]">5. IOT (Individual Obstacles)</strong>
                        <span className="text-[10px] text-[var(--fg-muted)]">10 physical obstacles (Tiger Leap, Burma Bridge, Commando Walk) in 3 mins.</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                        <strong className="block text-[var(--fg-primary)] font-bold text-[11px]">6. Command Task</strong>
                        <span className="text-[10px] text-[var(--fg-muted)]">You act as Commander, choose 2 subordinates, and execute obstacle hurdles.</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                        <strong className="block text-[var(--fg-primary)] font-bold text-[11px]">7. Snake Race (GOR)</strong>
                        <span className="text-[10px] text-[var(--fg-muted)]">Inter-group race carrying a heavy rolled tent with team war cries.</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)]">
                        <strong className="block text-[var(--fg-primary)] font-bold text-[11px]">8. Lecturette</strong>
                        <span className="text-[10px] text-[var(--fg-muted)]">3-minute impromptu talk on 1 of 4 topics with 3 minutes preparation.</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border-subtle)] col-span-1 sm:col-span-2">
                        <strong className="block text-[var(--fg-primary)] font-bold text-[11px]">9. FGT (Final Group Task)</strong>
                        <span className="text-[10px] text-[var(--fg-muted)]">Full group tackles one final complex obstacle together before completion.</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[var(--canvas-border-subtle)] text-[11px] font-mono text-[var(--gold-accent)]">
                      Assessor Metric: Evaluates practical intelligence, teamwork, dynamic courage, and Chetwode responsibility in physical action.
                    </div>

                  </div>
                </div>

                {/* Empty Spacer */}
                <div className="hidden lg:block lg:col-span-2 order-1 lg:order-2" />

                {/* Right: Summary Card */}
                <div className="lg:col-span-5 order-1 lg:order-3 space-y-3">
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border)] text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--gold-accent)]">
                    <Compass className="w-3.5 h-3.5" />
                    <span>DAY 03 - 04: GTO GROUND TESTING</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)]">
                    Stage-2 GTO Ground Tasks (Karmana)
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed">
                    Conducted in white PT kit on the outdoor obstacle course. The Group Testing Officer (GTO) evaluates you both as a team member and as a spontaneous leader navigating real physical challenges.
                  </p>
                </div>

              </div>

            </div>

            {/* ============================================================ */}
            {/* PARALLEL TRACK: PERSONAL INTERVIEW (KARMA)                   */}
            {/* ============================================================ */}
            <div className="relative pt-6">
              
              {/* Node Badge (Desktop) */}
              <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-6 w-10 h-10 rounded-full bg-[var(--canvas-surface)] border-2 border-[var(--primary-accent)] items-center justify-center text-[var(--primary-accent)] shadow-md z-10 font-mono text-xs font-bold">
                <UserCheck className="w-4 h-4 text-[var(--gold-accent)]" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left: Summary Card */}
                <div className="lg:col-span-5 lg:text-right space-y-3">
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border)] text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--primary-accent)]">
                    <UserCheck className="w-3.5 h-3.5 text-[var(--gold-accent)]" />
                    <span>DAY 02 - 04: PERSONAL INTERVIEW</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)]">
                    Personal Interview (Vacha & Karma)
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed">
                    A 45-to-90 minute deep, one-on-one dialogue with the Interviewing Officer (President or Deputy President of the board). The IO cross-examines your entire life journey mapped in your PIQ Form 107-A.
                  </p>
                </div>

                {/* Empty Spacer */}
                <div className="hidden lg:block lg:col-span-2" />

                {/* Right: Technical Breakdown */}
                <div className="lg:col-span-5">
                  <div className="hud-corner rounded-2xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] p-5 sm:p-6 shadow-sm space-y-4">
                    
                    <div className="flex items-center justify-between border-b border-[var(--canvas-border-subtle)] pb-3">
                      <span className="text-xs font-mono font-bold text-[var(--fg-primary)] flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-[var(--gold-accent)]" />
                        <span>The 5 Comprehensive CIQ Sequences</span>
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] font-semibold">
                        45 - 90 MINUTES
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs text-[var(--fg-secondary)] font-sans">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[var(--gold-accent)] shrink-0 mt-0.5" />
                        <span>
                          <strong>CIQ 1 (Academic Trajectory):</strong> Academic percentage rise/fall, favorite subjects, teachers liked/disliked, sports participated, competitive exams attempted.
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[var(--gold-accent)] shrink-0 mt-0.5" />
                        <span>
                          <strong>CIQ 2 (Social & Family Relations):</strong> Relationship with parents, siblings, pocket money, financial management, resolution of household disagreements.
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[var(--gold-accent)] shrink-0 mt-0.5" />
                        <span>
                          <strong>CIQ 3 (Friends & Social Circle):</strong> Type of friends you prefer, disagreements resolved, peer qualities admired, shared hobbies.
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[var(--gold-accent)] shrink-0 mt-0.5" />
                        <span>
                          <strong>CIQ 4 (Current Affairs & Defense):</strong> In-depth questions on international geopolitics, national issues, Armed Forces weapon systems, ranks, and commands.
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[var(--gold-accent)] shrink-0 mt-0.5" />
                        <span>
                          <strong>CIQ 5 (Self-Awareness & Motivation):</strong> Real motivations for joining defense, personal strengths, weaknesses worked upon, backup career plans.
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[var(--canvas-border-subtle)] text-[11px] font-mono text-[var(--gold-accent)]">
                      Assessor Metric: Evaluates authenticity, emotional maturity, moral courage, clarity of thought, and depth of personal life record.
                    </div>

                  </div>
                </div>

              </div>

            </div>

            {/* ============================================================ */}
            {/* STAGE 5: THE FINAL BOARD CONFERENCE & RECOMMENDATION         */}
            {/* ============================================================ */}
            <div className="relative pt-6">
              
              {/* Recommendation Golden Crest Node (Desktop) */}
              <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-6 w-12 h-12 rounded-full bg-[var(--canvas-surface)] border-2 border-emerald-500 items-center justify-center text-emerald-500 shadow-xl z-20 font-mono text-sm font-extrabold">
                <Award className="w-6 h-6 animate-pulse text-[var(--gold-accent)]" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left: Detailed Conference Protocol */}
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <div className="hud-corner rounded-2xl border-2 border-emerald-500/50 bg-[var(--canvas-surface)] p-5 sm:p-6 shadow-md space-y-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

                    <div className="flex items-center justify-between border-b border-[var(--canvas-border-subtle)] pb-3">
                      <span className="text-xs font-mono font-bold text-emerald-500 flex items-center gap-2">
                        <Award className="w-4 h-4" />
                        <span>The Grand Assembly & Recommendation</span>
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-500 font-bold border border-emerald-500/30">
                        FINAL VERDICT
                      </span>
                    </div>

                    <div className="space-y-3 text-xs text-[var(--fg-secondary)] font-sans">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>
                          <strong>Uniformed Board Assembly:</strong> All assessors (President, Psychologist, GTOs, Technical Officers) sit in formal dress uniform around the horseshoe table.
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>
                          <strong>1-to-5 Min Interaction:</strong> Candidate enters, salutes, and answers routine questions about stay, food, friends made, or border-case clarification questions.
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>
                          <strong>Cross-Mapping 15 OLQs:</strong> The 3 independent techniques (Manasa, Vacha, Karmana) are compared. If candidate meets minimum factor thresholds across techniques, recommendation is confirmed.
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>
                          <strong>The Plus Sign (+) Earned:</strong> Roll call of recommended chest numbers announced by the Technical Officer. Recommended candidates remain for Special Medical Board (SMB).
                        </span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[var(--canvas-border-subtle)] flex items-center justify-between text-xs font-mono">
                      <span className="text-[var(--fg-muted)]">Onward Progression:</span>
                      <span className="text-emerald-500 font-bold">Special Medical Board (SMB) → Merit List</span>
                    </div>

                  </div>
                </div>

                {/* Empty Spacer */}
                <div className="hidden lg:block lg:col-span-2 order-1 lg:order-2" />

                {/* Right: Summary Card */}
                <div className="lg:col-span-5 order-1 lg:order-3 space-y-3">
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-[var(--canvas-surface-subtle)] border border-[var(--canvas-border)] text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-500">
                    <Award className="w-3.5 h-3.5" />
                    <span>DAY 05: THE FINAL BOARD CONFERENCE</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--fg-primary)]">
                    The Recommendation & The Plus Sign
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed">
                    The culmination of your 5-day assessment. Here, the three independent assessors synthesize their separate evaluations to determine whether you possess the trainable officer spark.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
