"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import CrossedSwords from "@/components/CrossedSwords";
import Link from "next/link";
import { smoothScrollToId } from "@/lib/scrollUtils";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--canvas-border)] bg-[var(--canvas-bg)] text-[var(--fg-secondary)] text-xs font-mono">
      {/* Pre-footer Call to Action Banner */}
      <div className="border-b border-[var(--canvas-border)] bg-[var(--canvas-surface-subtle)] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] text-[10px] font-bold border border-[var(--service-badge-border)] shadow-xs">
            RECOMMENDATION READINESS INITIATIVE
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--fg-primary)] font-sans">
            Ready to test your mettle on the realistic simulators?
          </h2>
          <p className="max-w-xl mx-auto text-xs sm:text-sm text-[var(--fg-secondary)] font-sans">
            Do not let your first time facing the tight booklet timers, picture projections, or psychometric consistency checks be on the actual screening day at the board.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[var(--primary-accent)] hover:bg-[var(--primary-hover)] shadow-lg hover:shadow-[0_0_20px_var(--primary-glow)] transition-all cursor-pointer active:scale-95"
            >
              <span>Launch Candidate HQ</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => smoothScrollToId("ssb-journey")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider border border-[var(--canvas-border)] bg-[var(--canvas-surface)] hover:bg-[var(--canvas-surface-subtle)] text-[var(--fg-primary)] transition-all cursor-pointer active:scale-95"
            >
              <span>Back to Top of Journey ↑</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Meta */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5 text-[var(--fg-primary)] font-bold text-sm">
              <CrossedSwords className="w-5 h-5 text-[var(--primary-accent)]" />
              <span>SSB ASTRA • OFFICER PREPARATION SUITE</span>
            </div>
            <p className="text-[11px] text-[var(--fg-muted)] font-sans max-w-sm">
              Comprehensive full-spectrum preparation suite for Indian Armed Forces aspirants — covering Stage-1 Digital Screening (CSSS & OPAM), Legacy Booklets (OIR & PPDT), and Stage-2 Psych, GTO, and Interview batteries.
            </p>
            <div className="text-[10px] text-[var(--gold-accent)] font-bold">
              INDIAN ARMY • INDIAN NAVY • INDIAN AIR FORCE
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold text-[var(--fg-primary)] mb-3 uppercase tracking-wider">
              Practice Suites
            </div>
            <ul className="space-y-2 text-[11px] text-[var(--fg-muted)]">
              <li>
                <Link href="/screening/oir" className="hover:text-[var(--primary-accent)] transition-colors">
                  • Officer Intelligence Rating (OIR)
                </Link>
              </li>
              <li>
                <Link href="/screening/ppdt" className="hover:text-[var(--primary-accent)] transition-colors">
                  • Picture Perception & Discussion (PPDT)
                </Link>
              </li>
              <li>
                <Link href="/screening/csss" className="hover:text-[var(--primary-accent)] transition-colors">
                  • CSSS Cognitive Trial Battery
                </Link>
              </li>
              <li>
                <Link href="/screening/opam" className="hover:text-[var(--primary-accent)] transition-colors">
                  • OPAM 15-OLQ Psychometrics
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-[var(--primary-accent)] transition-colors">
                  • PIQ Dossier Form 107-A Analyzer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-bold text-[var(--fg-primary)] mb-3 uppercase tracking-wider">
              Target Commissioning Entries
            </div>
            <ul className="space-y-2 text-[11px] text-[var(--fg-muted)]">
              <li>• National Defence Academy (NDA)</li>
              <li>• Combined Defence Services (CDS)</li>
              <li>• Air Force Common Admission (AFCAT)</li>
              <li>• Technical Graduate Course (TGC / TES)</li>
              <li>• University Entry Scheme & INET</li>
              <li>• NCC Special Entry (Army, Navy, Air Force)</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-[var(--canvas-border)] mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-[10px] text-[var(--fg-muted)] gap-3">
          <div>
            © 2026 SSB Astra. Designed for Indian Armed Forces Aspirants.
          </div>
          <div>
            Services Selection Board (SSB) • Air Force Selection Board (AFSB) • Naval Selection Board (NSB)
          </div>
        </div>
      </div>
    </footer>
  );
}
