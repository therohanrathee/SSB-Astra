"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "What is the 5-day SSB interview selection process?",
    a: "The Services Selection Board (SSB), Air Force Selection Board (AFSB), and Naval Selection Board (NSB) run over five days after Day 0 arrival. Day 1 is Stage-1 Screening (OIR + PPDT, or CSSS + OPAM in trial centres). Candidates who screen in stay for Stage-2: Day 2 has written psychology tests (TAT, WAT, SRT, SD), Days 3 and 4 cover GTO outdoor group and obstacle tasks alongside individual personal interviews, and Day 5 is the final conference where recommended chest numbers are announced.",
  },
  {
    q: "How do I prepare for SSB Stage-1 Screening (OIR and PPDT)?",
    a: "For OIR (Officer Intelligence Rating), practice solving 40–50 basic verbal and non-verbal reasoning questions under tight time limits (around 17–30 minutes per booklet) to aim for an OIR-1 or OIR-2 score. For PPDT (Picture Perception & Discussion Test), practice observing a hazy picture for 30 seconds, noting characters clearly, writing a practical story in 4 minutes, narrating clearly in 1 minute, and participating constructively in the group discussion.",
  },
  {
    q: "Is there a 'right' or 'wrong' story in PPDT and TAT?",
    a: "No. There is no single right story theme. Assessors do not grade you for matching a template—they look at how clearly you observe the picture, how your main character handles a real situation step-by-step, and whether the ending is practical. Avoid forced tragedies, unrealistic solo heroics, or memorized coaching book plots.",
  },
  {
    q: "What is the difference between OIR + PPDT and the new CSSS + OPAM test?",
    a: "OIR + PPDT is still the standard Stage-1 screening process used across SSB centres. Alongside it, DIPR (DRDO) has introduced computer-based trials (CSSS + OPAM) at select selection labs. CSSS tests quick thinking, memory grids, 3D cube folding, and headphone audio cues on strict 16–30s timers with no going back, while OPAM checks personality traits and consistency across the 15 OLQs.",
  },
  {
    q: "What are the 15 OLQs (Officer Like Qualities) checked in SSB?",
    a: "The Psychologist, GTO, and Interviewing Officer independently check candidates across 15 OLQs grouped under four areas: Planning & Organising (effective intelligence, reasoning, organising ability, expression), Social Adjustment (social adaptability, cooperation, responsibility), Social Effectiveness (initiative, self-confidence, speed of decision, influencing the group, liveliness), and Dynamic qualities (determination, courage, stamina).",
  },
  {
    q: "Why is filling the SSB PIQ Form accurately so important?",
    a: "Your PIQ (Personal Information Questionnaire / Form 107-A) goes directly to the Psychologist and the Interviewing Officer. Most personal interview questions—about your school and college marks, family background, sports, hobbies, responsibilities, and past SSB attempts—come straight from what you write in your PIQ. Keeping it honest, neat, and consistent helps you answer smoothly in the interview.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="relative py-20 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header (anchor target placed here so scroll lands flush at the title) */}
        <div id="faq" className="scroll-mt-[72px] text-center mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] border border-[var(--service-badge-border)] shadow-xs">
            <HelpCircle className="w-3.5 h-3.5 text-[var(--primary-accent)]" />
            <span>Common Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--fg-primary)] tracking-tight">
            SSB Preparation FAQs
          </h2>
          <p className="text-sm sm:text-base text-[var(--fg-secondary)] max-w-xl mx-auto">
            Straight answers on SSB screening, Stage-2 tests, the 15 OLQs, and how to practice.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="hud-corner rounded-xl border glass-panel overflow-hidden transition-all hover:border-[var(--primary-accent)]/50"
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
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed border-t border-[var(--canvas-border-subtle)]/40 pt-4 glass-subpanel font-sans">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--primary-accent)]/25 to-transparent" />
    </section>
  );
}
