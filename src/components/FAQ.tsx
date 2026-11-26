"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, ShieldCheck } from "lucide-react";

const faqs = [
  {
    q: "How does the Day 1 Screening split work between the Legacy (OIR+PPDT) and New DIPR (CSSS+OPAM) systems?",
    a: "The Legacy System (OIR booklets + PPDT picture perception & group discussion) remains the active operational standard across all Selection Centres in India. Simultaneously, the New Computerised System (CSSS cognitive micro-timers + OPAM psychometrics), developed by DRDO's Defence Institute of Psychological Research (DIPR), is being administered in trial batches at select computer labs (e.g. 1 AFSB, 24 SSB). SSB Astra provides realistic simulators for both systems so candidates are 100% prepared regardless of board allocation.",
  },
  {
    q: "How do the 3 assessors (Psychologist, GTO, Interviewing Officer) evaluate candidates independently?",
    a: "The Services Selection Board evaluates candidates across three independent testing techniques: Psychological Assessment (written subconscious projection), Personal Interview (conscious life history and character dialogue), and Group Testing (outdoor teamwork and physical problem solving). The Psychologist tests your subconscious projection in writing (TAT, WAT, SRT, SD) without speaking to you; the Interviewing Officer evaluates your conscious life history, moral character, and intellectual clarity in a one-on-one dialogue (PIQ, CIQs); and the Group Testing Officer evaluates your real physical and group dynamics on the obstacle ground. Each assessor marks you across the 15 Officer Like Qualities (OLQs) independently before meeting at the Day 5 Final Board Conference.",
  },
  {
    q: "Is there any 'right' or 'wrong' perspective or story theme in PPDT and TAT?",
    a: "No. Assessors explicitly emphasize that no perspective or theme is inherently right or wrong. What assessors evaluate is how you perceive situations, structure solutions, and exhibit constructive action. Rote coaching, forcing artificial military heroes or tragic accidents onto neutral pictures, and unearned 'wishful thinking' endings raise red flags. Natural, realistic, and positive initiative is what earns recommendations.",
  },
  {
    q: "Why are per-question micro-timers (16 to 30 seconds) enforced in CSSS?",
    a: "Unlike civilian competitive exams where candidates can skip and return, the Armed Forces specifically assess rapid cognitive processing velocity, spatial orientation under stress, and split-second decisiveness. If a candidate cannot resolve a spatial cube rotation or sound differentiation within 20 seconds, it indicates hesitation under high-tempo operational environments.",
  },
  {
    q: "What is the Lie Scale / Saint Trap in the OPAM psychometric test?",
    a: "The Lie Scale (Social Desirability Scale) is an embedded psychological mechanism designed by DRDO to catch candidates who attempt to portray an artificially perfect or coached persona (e.g., claiming they 'never get angry', 'have never told a lie', or 'never procrastinate'). Selecting unrealistically virtuous responses raises your Lie score and can disqualify you from Stage-1 screening.",
  },
  {
    q: "How does SSB Astra prepare candidates for the complete 5-day gauntlet?",
    a: "SSB Astra provides precision-calibrated digital simulators covering every stage: AI PIQ Form 107-A validation and IO CIQ question forecasting, digitized OIR booklets with official DIPR 1-5 rating benchmarks, physical PPDT & TAT timers with mobile QR photo upload and psychological diagnostics, real-time Web Audio CSSS synthesizer batteries, interactive sand-model GPE crisis solvers, and rapid-fire interview audio drills.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className="scroll-mt-16 py-24 sm:py-32 border-b border-[var(--canvas-border)] bg-[var(--canvas-bg)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] border border-[var(--service-badge-border)] shadow-xs">
            <HelpCircle className="w-3.5 h-3.5 text-[var(--primary-accent)]" />
            <span>Assessor Intelligence & FAQ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--fg-primary)] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[var(--fg-secondary)] max-w-xl mx-auto">
            Essential clarity on the 5-day selection science, the Stage-1 screening bifurcation, and assessor evaluation parameters.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="hud-corner rounded-xl border border-[var(--canvas-border)] bg-[var(--canvas-surface)] overflow-hidden shadow-xs transition-all hover:border-[var(--primary-accent)]/50"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-semibold text-[var(--fg-primary)] text-sm sm:text-base hover:text-[var(--primary-accent)] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[var(--primary-accent)] shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--fg-muted)] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[var(--primary-accent)]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed border-t border-[var(--canvas-border-subtle)] pt-4 bg-[var(--canvas-surface-subtle)]/50 font-sans">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
