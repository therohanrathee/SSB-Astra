"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ChevronRight, ShieldCheck } from "lucide-react";
import { smoothScrollToId } from "@/lib/scrollUtils";

export default function SSBHero() {
  return (
    <section className="relative border-b border-[var(--canvas-border)] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Soft top ambient radial tint */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 35%, var(--primary-glow), transparent 72%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          {/* Services Selection Boards Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--service-badge-border)]/60 bg-[var(--service-badge-bg)]/25 backdrop-blur-[2px] text-[var(--service-badge-text)] text-xs font-mono tracking-wider font-semibold shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>ARMY (SSB) • AIR FORCE (AFSB) • NAVY (NSB)</span>
          </div>

          {/* Primary SEO Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-[var(--fg-primary)] font-sans">
            Complete SSB Interview{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary-accent)] via-[var(--gold-accent)] to-[var(--military-olive)]">
              Preparation &amp; 5-Day Guide.
            </span>
          </h1>

          {/* Crystal-clear glassmorphic container so the interactive grid & hover glow stay sharp behind readable text */}
          <div className="max-w-2xl mx-auto px-5 py-3.5 rounded-2xl bg-[var(--canvas-surface)]/[0.03] backdrop-blur-[1.5px] border border-[var(--canvas-border)]/25 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)]">
            <p className="text-sm sm:text-base lg:text-lg text-[var(--fg-primary)] leading-relaxed font-sans">
              Preparing for{" "}
              <strong className="text-[var(--fg-primary)] font-bold">
                NDA, CDS, AFCAT, TGC, TES, or NCC SSB
              </strong>
              ? See what happens from Day 0 reporting to Day 5 conference—how{" "}
              <strong className="text-[var(--fg-primary)] font-bold">
                OIR, PPDT, Psychological tests, GTO tasks, and the Personal Interview
              </strong>{" "}
              work—and practice under real board timers before you report.
            </p>
          </div>

          {/* Symmetrical 4-Card Summary Grid (Uniform 1-line values, centered spacing) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto font-mono pt-1">
            <div className="px-3.5 py-3 rounded-xl border border-[var(--canvas-border)]/30 bg-[var(--canvas-surface)]/5 backdrop-blur-[2px] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] flex flex-col items-center justify-center text-center gap-0.5">
              <span className="text-[9px] text-[var(--fg-muted)] uppercase tracking-wider">
                SCHEDULE
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-[var(--primary-accent)] whitespace-nowrap">
                5 Days at Board
              </span>
            </div>

            <div className="px-3.5 py-3 rounded-xl border border-[var(--canvas-border)]/30 bg-[var(--canvas-surface)]/5 backdrop-blur-[2px] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] flex flex-col items-center justify-center text-center gap-0.5">
              <span className="text-[9px] text-[var(--fg-muted)] uppercase tracking-wider">
                ASSESSED TRAITS
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-[var(--gold-accent)] whitespace-nowrap">
                15 Core OLQs
              </span>
            </div>

            <div className="px-3.5 py-3 rounded-xl border border-[var(--canvas-border)]/30 bg-[var(--canvas-surface)]/5 backdrop-blur-[2px] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] flex flex-col items-center justify-center text-center gap-0.5">
              <span className="text-[9px] text-[var(--fg-muted)] uppercase tracking-wider">
                BOARD PANEL
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-emerald-500 whitespace-nowrap">
                Psych • GTO • IO
              </span>
            </div>

            <div className="px-3.5 py-3 rounded-xl border border-[var(--canvas-border)]/30 bg-[var(--canvas-surface)]/5 backdrop-blur-[2px] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] flex flex-col items-center justify-center text-center gap-0.5">
              <span className="text-[9px] text-[var(--fg-muted)] uppercase tracking-wider">
                ENTRIES
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-[var(--fg-primary)] whitespace-nowrap">
                NDA • CDS • AFCAT
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => smoothScrollToId("ssb-journey")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider text-white bg-[var(--primary-accent)] hover:bg-[var(--primary-hover)] transition-all shadow-md hover:shadow-[0_0_20px_var(--primary-glow)] active:scale-95 cursor-pointer"
            >
              <span>Read the 5-Day SSB Process</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>

            <Link
              href="/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider border border-[var(--canvas-border)]/40 bg-[var(--canvas-surface)]/10 backdrop-blur-[2px] text-[var(--fg-primary)] hover:border-[var(--primary-accent)] hover:bg-[var(--canvas-surface)]/20 transition-all active:scale-95 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)]"
            >
              <span>Start Practicing Tests</span>
              <ChevronRight className="w-4 h-4 text-[var(--gold-accent)]" />
            </Link>
          </div>

          {/* Practical Guidance Note */}
          <div className="pt-3 flex items-center justify-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--canvas-surface)]/[0.03] backdrop-blur-[1.5px] border border-[var(--canvas-border)]/25 text-[11px] sm:text-xs font-mono text-[var(--fg-secondary)] max-w-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)]">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--gold-accent)] shrink-0" />
              <span>
                Assessors look for honest, practical thinking—not memorized coaching stories.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
