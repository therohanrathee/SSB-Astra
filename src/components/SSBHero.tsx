"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ChevronRight, Sparkles } from "lucide-react";
import InteractiveGridBackground from "@/components/InteractiveGridBackground";
import { smoothScrollToId } from "@/lib/scrollUtils";

export default function SSBHero() {
  return (
    <InteractiveGridBackground className="border-b border-[var(--canvas-border)] overflow-hidden bg-[var(--canvas-bg)]">
      <section className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            {/* Tri-Services Mission Identifier Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--service-badge-border)] bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] text-xs font-mono tracking-wider font-semibold shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>INDIAN ARMY • INDIAN NAVY • INDIAN AIR FORCE</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-[var(--fg-primary)] font-sans">
              The 5-Day Gauntlet to the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary-accent)] via-[var(--gold-accent)] to-[var(--military-olive)]">
                Plus Sign.
              </span>
            </h1>

            {/* Subtitle / Core Philosophy */}
            <p className="text-sm sm:text-base lg:text-lg text-[var(--fg-secondary)] max-w-2xl mx-auto leading-relaxed font-sans">
              A comprehensive, transparent breakdown of the complete Services Selection Board
              assessment pipeline. Understand how assessors evaluate your raw leadership potential
              through{" "}
              <strong className="text-[var(--fg-primary)] font-semibold">
                Psychological Assessment
              </strong>
              ,{" "}
              <strong className="text-[var(--fg-primary)] font-semibold">Personal Interview</strong>
              , and{" "}
              <strong className="text-[var(--fg-primary)] font-semibold">
                Group Testing Officer (GTO) Ground Tasks
              </strong>
              .
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 max-w-2xl mx-auto font-mono text-left pt-2">
              <div className="p-2.5 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)]/90 shadow-xs">
                <span className="text-[9px] text-[var(--fg-muted)] block uppercase tracking-wider">
                  DURATION
                </span>
                <span className="text-sm font-extrabold text-[var(--primary-accent)]">
                  5 Strict Days
                </span>
              </div>
              <div className="p-2.5 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)]/90 shadow-xs">
                <span className="text-[9px] text-[var(--fg-muted)] block uppercase tracking-wider">
                  EVALUATION
                </span>
                <span className="text-sm font-extrabold text-[var(--gold-accent)]">
                  15 Core OLQs
                </span>
              </div>
              <div className="p-2.5 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)]/90 shadow-xs">
                <span className="text-[9px] text-[var(--fg-muted)] block uppercase tracking-wider">
                  TECHNIQUES
                </span>
                <span className="text-sm font-extrabold text-emerald-500">3 Independent</span>
              </div>
              <div className="p-2.5 rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)]/90 shadow-xs">
                <span className="text-[9px] text-[var(--fg-muted)] block uppercase tracking-wider">
                  OUTCOME
                </span>
                <span className="text-sm font-extrabold text-[var(--fg-primary)]">
                  Recommendation
                </span>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-3">
              <button
                type="button"
                onClick={() => smoothScrollToId("ssb-journey")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider text-white bg-[var(--primary-accent)] hover:bg-[var(--primary-hover)] transition-all shadow-md hover:shadow-[0_0_20px_var(--primary-glow)] active:scale-95 cursor-pointer"
              >
                <span>Explore The 5-Day Flowing Journey</span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </button>

              <Link
                href="/dashboard"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider border border-[var(--canvas-border)] bg-[var(--canvas-surface)] text-[var(--fg-primary)] hover:border-[var(--primary-accent)] hover:bg-[var(--canvas-surface-subtle)] transition-all active:scale-95 shadow-xs"
              >
                <span>Candidate HQ &amp; Simulator Suites</span>
                <ChevronRight className="w-4 h-4 text-[var(--gold-accent)]" />
              </Link>
            </div>

            {/* Tactical Adage Banner */}
            <div className="pt-4 flex items-center justify-center">
              <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono text-[var(--fg-muted)] border-t border-[var(--canvas-border-subtle)] pt-4 max-w-xl">
                <Sparkles className="w-3.5 h-3.5 text-[var(--gold-accent)] shrink-0" />
                <span>
                  &ldquo;Officers are not manufactured; they are discovered. The board looks for
                  the natural spark.&rdquo;
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </InteractiveGridBackground>
  );
}
