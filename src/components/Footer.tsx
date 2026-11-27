"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import CrossedSwords from "@/components/CrossedSwords";
import Link from "next/link";
import { smoothScrollToId } from "@/lib/scrollUtils";

export default function Footer() {
  return (
    <footer className="text-[var(--fg-secondary)] text-xs font-mono">
      {/* Pre-footer Call to Action Banner */}
      <div className="relative py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] text-[10px] font-bold border border-[var(--service-badge-border)] shadow-xs">
            SSB PRACTICE PORTAL
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--fg-primary)] font-sans">
            Ready to start your SSB preparation?
          </h2>
          <p className="max-w-xl mx-auto text-xs sm:text-sm text-[var(--fg-secondary)] font-sans">
            Practice OIR booklets, PPDT picture stories, computerised CSSS &amp; OPAM tests, and your PIQ form before stepping into the selection centre.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[var(--primary-accent)] hover:bg-[var(--primary-hover)] shadow-lg hover:shadow-[0_0_20px_var(--primary-glow)] transition-all cursor-pointer active:scale-95"
            >
              <span>Go to Candidate Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => smoothScrollToId("ssb-journey")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider border glass-chip hover:bg-[var(--canvas-surface)]/15 text-[var(--fg-primary)] transition-all cursor-pointer active:scale-95"
            >
              <span>Back to 5-Day Process ↑</span>
            </button>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--primary-accent)]/25 to-transparent" />
      </div>

      {/* Main Footer Links & Meta */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5 text-[var(--fg-primary)] font-bold text-sm">
              <CrossedSwords className="w-5 h-5 text-[var(--primary-accent)]" />
              <span>SSB ASTRA • SSB INTERVIEW PREPARATION</span>
            </div>
            <p className="text-[11px] text-[var(--fg-muted)] font-sans max-w-sm">
              Online SSB preparation platform covering Stage-1 OIR &amp; PPDT, new CSSS &amp; OPAM screening trials, PIQ Form 107-A review, and complete 5-day SSB guidance for Army, Navy, and Air Force aspirants.
            </p>
            <div className="text-[10px] text-[var(--gold-accent)] font-bold">
              INDIAN ARMY • INDIAN NAVY • INDIAN AIR FORCE
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold text-[var(--fg-primary)] mb-3 uppercase tracking-wider">
              Practice Modules
            </div>
            <ul className="space-y-2 text-[11px] text-[var(--fg-muted)]">
              <li>
                <Link href="/screening/oir" className="hover:text-[var(--primary-accent)] transition-colors">
                  • OIR Verbal &amp; Non-Verbal Tests
                </Link>
              </li>
              <li>
                <Link href="/screening/ppdt" className="hover:text-[var(--primary-accent)] transition-colors">
                  • PPDT Picture Story Simulator
                </Link>
              </li>
              <li>
                <Link href="/screening/csss" className="hover:text-[var(--primary-accent)] transition-colors">
                  • CSSS Computerised Screening
                </Link>
              </li>
              <li>
                <Link href="/screening/opam" className="hover:text-[var(--primary-accent)] transition-colors">
                  • OPAM 15-OLQ Assessment
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-[var(--primary-accent)] transition-colors">
                  • SSB PIQ Form 107-A Analyzer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-bold text-[var(--fg-primary)] mb-3 uppercase tracking-wider">
              Officer Entries Covered
            </div>
            <ul className="space-y-2 text-[11px] text-[var(--fg-muted)]">
              <li>• NDA (National Defence Academy)</li>
              <li>• CDS (IMA / OTA / AFA / INA)</li>
              <li>• AFCAT (Air Force Selection Board)</li>
              <li>• TGC, TES &amp; SSC Tech</li>
              <li>• INET (Naval Selection Board)</li>
              <li>• NCC Special Entry Scheme</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--canvas-border)] mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-[10px] text-[var(--fg-muted)] gap-3">
          <div>© 2026 SSB Astra. Built for Indian Armed Forces Aspirants.</div>
          <div>
            Services Selection Board (SSB) • Air Force Selection Board (AFSB) • Naval Selection Board (NSB)
          </div>
        </div>
      </div>
    </footer>
  );
}
