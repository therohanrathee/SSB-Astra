"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  ChevronRight,
  LogOut,
  Terminal,
  BookOpen,
  Compass,
  Shield,
  ShieldAlert,
  Sparkles,
  Flame,
  Target,
  Edit3,
  PlayCircle,
  ArrowRight,
  UserCheck,
  Zap,
  FileText,
  Crosshair,
  MessageSquareQuote,
} from "lucide-react";
import CrossedSwords from "@/components/CrossedSwords";
import ThemeToggle from "@/components/ThemeToggle";
import { supabase } from "@/lib/supabaseClient";
import { clearCandidateLocalState, signOutCandidate, syncActiveUserStorage } from "@/lib/authClient";
import { getDynamicOfficerGreeting } from "@/lib/greeting";
import { smoothScrollToId } from "@/lib/scrollUtils";
import type { PiqAssessment, PiqFormData } from "@/app/profile/page";

const GLASS_PANEL =
  "bg-[var(--canvas-surface)]/[0.05] backdrop-blur-[2px] border border-[var(--canvas-border)]/40 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14)]";
const GLASS_SUBPANEL =
  "bg-[var(--canvas-surface)]/[0.04] backdrop-blur-[1.5px] border border-[var(--canvas-border)]/30";
const GLASS_CHIP =
  "bg-[var(--canvas-surface)]/[0.06] backdrop-blur-[1.5px] border border-[var(--canvas-border)]/35";

interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  dob?: string;
  gender?: string | null;
  target_entry?: string;
  profile_completion_pct: number;
  last_piq_uploaded_at?: string;
}

interface LastActivity {
  id: "interview" | "screening" | "psychology" | "gto" | "piq";
  title: string;
  subtitle: string;
  moduleLabel: string;
  badge: string;
  actionUrl: string;
  actionLabel: string;
  estTime: string;
  progressPct?: number;
  timestamp?: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [assessment, setAssessment] = useState<PiqAssessment | null>(null);
  const [piqData, setPiqData] = useState<PiqFormData | null>(null);
  const [loading, setLoading] = useState(true);
  const [greeting, setGreeting] = useState("Welcome, Future Officer");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Active testing wing tab (Day-wise classifications)
  const [activeTab, setActiveTab] = useState<"screening" | "psychology" | "gto" | "interview">("screening");

  // Continue where left off state
  const [lastActivity, setLastActivity] = useState<LastActivity | null>(null);

  // Interactive modal for practicing predicted IO question
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null);
  const [drillLaunchedNotice, setDrillLaunchedNotice] = useState<string | null>(null);

  useEffect(() => {
    // Close dropdown on outside click
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    let active = true;

    async function loadUser() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!active) return;

        if (!user) {
          clearCandidateLocalState();
          router.replace("/login?next=%2Fdashboard");
          return;
        }

        // Isolate cache strictly to the currently authenticated user
        syncActiveUserStorage(user.id);

        let activeProfile: UserProfile = {
          id: user.id,
          email: user.email || "",
          full_name: user.user_metadata?.full_name || "Aspirant",
          target_entry: user.user_metadata?.target_entry || "CDS",
          gender: null,
          profile_completion_pct: 30,
        };
        let activeAssessment: PiqAssessment | null = null;
        let activePiqData: PiqFormData | null = null;

        // Fetch user profile from Supabase
        const { data } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .maybeSingle();

        if (!active) return;

        if (data) {
          activeProfile = data;
          if (data.piq_assessment) {
            try {
              activeAssessment =
                typeof data.piq_assessment === "string"
                  ? JSON.parse(data.piq_assessment)
                  : data.piq_assessment;
            } catch (e) {
              console.warn("[Dashboard] Could not parse remote piq_assessment:", e);
            }
          }
          if (data.piq_data) {
            try {
              activePiqData =
                typeof data.piq_data === "string" ? JSON.parse(data.piq_data) : data.piq_data;
            } catch (e) {
              console.warn("[Dashboard] Could not parse remote piq_data:", e);
            }
          }
        }

        // LocalStorage fallback scoped cleanly to active user ID
        if (!activeAssessment) {
          try {
            const cachedAss = localStorage.getItem("ssb_candidate_piq_assessment");
            if (cachedAss) activeAssessment = JSON.parse(cachedAss);
          } catch {}
        }
        if (!activePiqData) {
          try {
            const cachedPiq = localStorage.getItem("ssb_candidate_piq_data");
            if (cachedPiq) activePiqData = JSON.parse(cachedPiq);
          } catch {}
        }

        setProfile(activeProfile);
        setAssessment(activeAssessment);
        setPiqData(activePiqData);
        setGreeting(
          getDynamicOfficerGreeting(
            activePiqData?.full_name || activeProfile.full_name,
            activePiqData?.gender || activeProfile.gender
          )
        );

        // Load or initialize "Continue where we left off"
        try {
          const savedActivity = localStorage.getItem("ssb_last_activity");
          if (savedActivity) {
            setLastActivity(JSON.parse(savedActivity));
          } else if (activeAssessment) {
            const qCount = activeAssessment.io_probable_questions?.length || 15;
            setLastActivity({
              id: "interview",
              title: "Personal Interview & Predicted IO Questions",
              subtitle: `${qCount} tailored rapid-fire questions ready based on your PIQ`,
              moduleLabel: "Stage-2 Interview Wing",
              badge: "IO PREDICTIONS ACTIVE",
              actionUrl: "#interview",
              actionLabel: "Resume Interview Prep",
              estTime: "15-20 min drill",
              progressPct: 70,
              timestamp: "Recent Session",
            });
          } else {
            setLastActivity({
              id: "piq",
              title: "PIQ Dossier Intake & Form 107-A",
              subtitle:
                "Autofill your 14 dossier sections or scan physical form to unlock Officer scoring & interview forecast",
              moduleLabel: "Dossier Foundation",
              badge: "STEP 1 OF 5",
              actionUrl: "/profile",
              actionLabel: "Complete Dossier",
              estTime: "5 min review",
              progressPct: activeProfile.profile_completion_pct || 30,
              timestamp: "Pending Verification",
            });
          }
        } catch (e) {
          console.warn("[Dashboard] Last activity error:", e);
        }

        setLoading(false);
      } catch (err) {
        console.error("Failed to load user:", err);
        if (active) {
          clearCandidateLocalState();
          router.replace("/login?next=%2Fdashboard");
        }
      }
    }

    void loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" || !session?.user) {
        clearCandidateLocalState();
        router.replace("/login?next=%2Fdashboard");
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [router]);

  const handleLogout = async () => {
    await signOutCandidate((path) => router.replace(path));
  };

  const updateLastActivity = (activity: LastActivity) => {
    setLastActivity(activity);
    try {
      localStorage.setItem("ssb_last_activity", JSON.stringify(activity));
    } catch (e) {
      console.warn("Could not save last activity", e);
    }
  };

  const handleResumeActivity = () => {
    if (!lastActivity) return;
    if (lastActivity.actionUrl === "/profile") {
      router.push("/profile");
    } else if (lastActivity.actionUrl.startsWith("#")) {
      const tab = lastActivity.actionUrl.replace("#", "") as "screening" | "psychology" | "gto" | "interview";
      if (["screening", "psychology", "gto", "interview"].includes(tab)) {
        setActiveTab(tab);
      } else {
        setActiveTab("interview");
      }
      smoothScrollToId("suites-section", 76);
    }
  };

  const handleLaunchDrill = (
    moduleKey: "interview" | "screening" | "psychology" | "gto",
    drillName: string,
    estTime: string
  ) => {
    const activityMap: Record<typeof moduleKey, { label: string; badge: string }> = {
      interview: { label: "Stage-2 Interview", badge: "INTERVIEW PRACTICE" },
      screening: { label: "Stage-1 Screening", badge: "SCREENING PRACTICE" },
      psychology: { label: "Stage-2 Psychology", badge: "PSYCHOLOGY PRACTICE" },
      gto: { label: "Stage-2 GTO Tasks", badge: "GTO PRACTICE" },
    };

    updateLastActivity({
      id: moduleKey,
      title: drillName,
      subtitle: `Selected module in ${activityMap[moduleKey].label}`,
      moduleLabel: activityMap[moduleKey].label,
      badge: activityMap[moduleKey].badge,
      actionUrl: `#${moduleKey}`,
      actionLabel: "Open Module",
      estTime,
      progressPct: 45,
      timestamp: "Recent",
    });

    setDrillLaunchedNotice(
      `Coming Soon: Interactive ${drillName} (${estTime}) is planned for the Stage-2 release.`
    );
    setTimeout(() => {
      setDrillLaunchedNotice(null);
    }, 3500);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center font-mono text-xs text-[var(--fg-muted)] gap-3">
        <CrossedSwords className="w-8 h-8 text-[var(--primary-accent)] animate-pulse" />
        <span className="tracking-widest">LOADING CANDIDATE DASHBOARD...</span>
      </div>
    );
  }

  const completionPct = Math.max(
    profile?.profile_completion_pct || 30,
    assessment ? 100 : piqData?.full_name ? 90 : 30
  );
  const targetEntry = profile?.target_entry || piqData?.target_entry || "CDS";
  const piqScore = assessment?.piq_score || null;
  const predictedQuestions: string[] = assessment?.io_probable_questions || [];

  // Dynamic Board Naming (Services Selection Board, Air Force Selection Board, Naval Selection Board)
  const boardName = (() => {
    const entry = (targetEntry || "").toUpperCase();
    if (entry.includes("AFCAT") || entry.includes("AIR") || entry.includes("FLYING") || entry.includes("METEOROLOGY")) {
      return "AIR FORCE SELECTION BOARD (AFSB)";
    }
    if (entry.includes("NAVY") || entry.includes("NAVAL") || entry.includes("INET") || entry.includes("10+2 B.TECH")) {
      return "NAVAL SELECTION BOARD (NSB)";
    }
    return "SERVICES SELECTION BOARD (SSB)";
  })();

  // Concise next focus suggestion based on candidate PIQ profile
  const focusSuggestion = (() => {
    if (assessment?.recommendations_for_improvement && assessment.recommendations_for_improvement.length > 0) {
      return assessment.recommendations_for_improvement[0];
    }
    if (assessment?.vulnerabilities_and_red_flags && assessment.vulnerabilities_and_red_flags.length > 0) {
      return `Focus area: Review ${assessment.vulnerabilities_and_red_flags[0]} ahead of your Personal Interview.`;
    }
    if (completionPct < 80) {
      return "Complete your PIQ Form 107-A to unlock personalized Interviewing Officer questions.";
    }
    if (piqScore && piqScore < 70) {
      return "Practice OIR booklets regularly to sharpen speed and raise your Stage-1 grade.";
    }
    return "Practice Day-1 Screening (OIR & PPDT) to build timing before your reporting date.";
  })();

  return (
    <div className="min-h-screen flex flex-col font-mono text-[var(--fg-primary)]">
      
      {/* Top Floating Action Pill Header */}
      <header className="sticky top-0 z-40 px-4 sm:px-8 py-3.5 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          
          {/* Left: Brand / Home Link */}
          <Link 
            href="/" 
            className={`pointer-events-auto flex items-center gap-2.5 px-3 py-1.5 rounded-xl ${GLASS_PANEL} hover:border-[var(--primary-accent)] transition-all group`}
          >
            <div className="w-7 h-7 rounded-md border border-[var(--primary-accent)]/60 bg-[var(--canvas-surface)]/15 flex items-center justify-center shadow-xs">
              <CrossedSwords className="w-4 h-4 text-[var(--primary-accent)]" />
            </div>
            <div>
              <span className="text-xs sm:text-sm font-extrabold tracking-wider">
                SSB<span className="text-[var(--gold-accent)] font-semibold">ASTRA</span>
              </span>
              <span className="text-[8px] sm:text-[9px] block text-[var(--fg-muted)] leading-none uppercase">CANDIDATE PORTAL</span>
            </div>
          </Link>

          {/* Center Navigation Pill (Desktop) */}
          <nav className={`pointer-events-auto hidden md:flex items-center gap-1 p-1 rounded-xl ${GLASS_PANEL} text-xs`}>
            <button
              type="button"
              onClick={() => {
                setActiveTab("screening");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-3 py-1 rounded-lg font-bold text-[var(--primary-accent)] bg-[var(--primary-accent)]/15 border border-[var(--primary-accent)]/25 transition-colors cursor-pointer"
            >
              Candidate Dashboard
            </button>
            <Link
              href="/screening"
              className="px-3 py-1 rounded-lg font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--canvas-surface)]/15 transition-colors"
            >
              Screening Hub
            </Link>
            <Link
              href="/profile"
              className="px-3 py-1 rounded-lg font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--canvas-surface)]/15 transition-colors"
            >
              PIQ Form
            </Link>
          </nav>

          {/* Right: Floating Theme Toggle & User Profile Widget */}
          <div className="pointer-events-auto flex items-center gap-2.5 sm:gap-3">
            <ThemeToggle compact />

            <div className="relative" ref={menuRef}>
              {completionPct < 100 ? (
                /* Extended Profile Window when profile is not complete */
                <div className={`flex items-center gap-2 sm:gap-2.5 ${GLASS_PANEL} rounded-lg py-1 px-2.5`}>
                  <Link
                    href="/profile"
                    className="text-[10px] font-bold px-2 py-1 rounded bg-[var(--primary-accent)] text-white hover:bg-[var(--primary-hover)] transition-all whitespace-nowrap active:scale-95 shadow-sm"
                    title="Complete your Personal Information Questionnaire"
                  >
                    Complete PIQ
                  </Link>

                  <div className="hidden sm:block text-right">
                    <span className="text-xs font-bold text-[var(--fg-primary)] block truncate max-w-[100px]">
                      {profile?.full_name?.split(" ")[0]}
                    </span>
                    <span className="text-[9px] text-[var(--gold-accent)] font-semibold block">
                      {completionPct}% Dossier
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="w-7 h-7 rounded-full border border-[var(--primary-accent)]/50 bg-[var(--primary-accent)]/15 text-[var(--primary-accent)] hover:border-[var(--primary-accent)] flex items-center justify-center font-bold text-xs shrink-0 cursor-pointer"
                    title="Account menu"
                  >
                    {profile?.full_name?.charAt(0).toUpperCase() || "A"}
                  </button>
                </div>
              ) : (
                /* Compact Icon when profile is 100% complete */
                <button
                  type="button"
                  onClick={() => setMenuOpen(!menuOpen)}
                  className={`w-8 h-8 rounded-full border border-[var(--primary-accent)]/60 bg-[var(--primary-accent)]/15 backdrop-blur-[2px] text-[var(--primary-accent)] hover:border-[var(--primary-accent)] flex items-center justify-center font-bold text-xs shrink-0 transition-transform active:scale-95 shadow-sm cursor-pointer`}
                  title="Account menu"
                >
                  {profile?.full_name?.charAt(0).toUpperCase() || "A"}
                </button>
              )}

              {/* Profile Dropdown Menu */}
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl border border-[var(--canvas-border)]/60 bg-[var(--canvas-bg)]/90 backdrop-blur-xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-100 font-mono">
                  <div className="p-2 border-b border-[var(--canvas-border)] mb-1">
                    <div className="text-xs font-bold text-[var(--fg-primary)] truncate">
                      {profile?.full_name}
                    </div>
                    <div className="text-[10px] text-[var(--fg-muted)] truncate">
                      {profile?.email}
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
                      <span className="text-[9px] px-2 py-0.5 rounded bg-[var(--service-badge-bg)] text-[var(--service-badge-text)] font-semibold border border-[var(--service-badge-border)]">
                        ENTRY: {targetEntry}
                      </span>
                      {piqScore !== null && (
                        <span className="text-[9px] px-2 py-0.5 rounded bg-[var(--military-olive)]/15 text-[var(--military-olive)] font-bold border border-[var(--military-olive)]/30">
                          PIQ: {piqScore}/100
                        </span>
                      )}
                    </div>
                  </div>

                  <Link
                    href="/screening"
                    onClick={() => setMenuOpen(false)}
                    className="w-full text-left flex items-center gap-2 px-2.5 py-2 text-xs rounded-lg hover:bg-[var(--canvas-surface-subtle)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] transition-colors md:hidden"
                  >
                    <Terminal className="w-3.5 h-3.5 text-[var(--primary-accent)]" />
                    <span>Screening Hub</span>
                  </Link>

                  <Link
                    href="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="w-full text-left flex items-center gap-2 px-2.5 py-2 text-xs rounded-lg hover:bg-[var(--canvas-surface-subtle)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[var(--gold-accent)]" />
                    <span>View / Re-Scan PIQ Dossier</span>
                  </Link>

                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      handleLogout();
                    }}
                    className="w-full text-left flex items-center gap-2 px-2.5 py-2 text-xs rounded-lg hover:bg-rose-500/10 text-rose-500 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Command Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-12 w-full space-y-6 sm:space-y-8 flex-1">
        
        {/* Notice Toast when upcoming module is clicked */}
        {drillLaunchedNotice && (
          <div className={`p-3 rounded-xl border-[var(--primary-accent)]/40 bg-[var(--primary-accent)]/10 backdrop-blur-[2px] text-[var(--primary-accent)] text-xs font-bold flex items-center justify-between shadow-sm animate-in fade-in duration-200`}>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 shrink-0" />
              <span>{drillLaunchedNotice}</span>
            </div>
            <span className="text-[10px] text-[var(--fg-muted)] shrink-0 ml-3">Upcoming Module</span>
          </div>
        )}

        {/* 1. Candidate Briefing Header & Key Metrics */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-[var(--canvas-border)]/45 pb-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[var(--service-badge-bg)]/25 backdrop-blur-[2px] text-[var(--service-badge-text)] border border-[var(--service-badge-border)]/50">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>ENTRY: {targetEntry} • {boardName}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--fg-primary)] tracking-tight">
              {greeting}
            </h1>

            {/* Balanced Symmetrical Focus Callout */}
            <div className={`w-fit max-w-2xl rounded-xl border-[var(--primary-accent)]/25 ${GLASS_SUBPANEL} px-4 py-3`}>
              <p className="text-xs sm:text-sm text-[var(--fg-secondary)] font-sans leading-relaxed">
                <span className="inline-flex items-center px-2 py-0.5 mr-2 -translate-y-[1px] rounded-md bg-[var(--primary-accent)]/15 border border-[var(--primary-accent)]/30 text-[var(--primary-accent)] text-[10px] font-mono font-bold uppercase tracking-wider align-middle">
                  Focus
                </span>
                <span>{focusSuggestion}</span>
              </p>
            </div>
          </div>

          {/* Symmetrical Glassmorphic Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full lg:w-auto shrink-0 text-xs font-mono">
            <div className={`px-3.5 py-2.5 rounded-xl ${GLASS_PANEL} min-w-[96px] flex flex-col items-center justify-center text-center gap-0.5`}>
              <span className="text-[9px] text-[var(--fg-muted)] block uppercase tracking-wider">
                TARGET
              </span>
              <span className="font-extrabold text-[var(--primary-accent)] whitespace-nowrap">
                {targetEntry}
              </span>
            </div>

            <div className={`px-3.5 py-2.5 rounded-xl ${GLASS_PANEL} min-w-[96px] flex flex-col items-center justify-center text-center gap-0.5`}>
              <span className="text-[9px] text-[var(--fg-muted)] block uppercase tracking-wider">
                PIQ SCORE
              </span>
              <span
                className={`font-extrabold whitespace-nowrap ${
                  piqScore && piqScore >= 70 ? "text-[var(--military-olive)]" : "text-[var(--gold-accent)]"
                }`}
              >
                {piqScore !== null ? `${piqScore}/100` : "Pending"}
              </span>
            </div>

            <div className={`px-3.5 py-2.5 rounded-xl ${GLASS_PANEL} min-w-[96px] flex flex-col items-center justify-center text-center gap-0.5`}>
              <span className="text-[9px] text-[var(--fg-muted)] block uppercase tracking-wider">
                DOSSIER
              </span>
              <span className="font-extrabold text-emerald-500 whitespace-nowrap">
                {completionPct === 100 ? "100% Ready" : `${completionPct}%`}
              </span>
            </div>

            <div className={`px-3.5 py-2.5 rounded-xl ${GLASS_PANEL} min-w-[96px] flex flex-col items-center justify-center text-center gap-0.5`}>
              <span className="text-[9px] text-[var(--fg-muted)] block uppercase tracking-wider">
                IO FORECAST
              </span>
              <span className="font-extrabold text-[var(--fg-primary)] whitespace-nowrap">
                {predictedQuestions.length > 0 ? `${predictedQuestions.length} Qs` : "Pending"}
              </span>
            </div>
          </div>
        </div>

        {/* 2. Top Card: Continue Where You Left Off */}
        {lastActivity && (
          <div className={`p-4 sm:p-5 rounded-2xl ${GLASS_PANEL} border-[var(--primary-accent)]/40 relative overflow-hidden group`}>
            <div className="absolute top-0 right-0 w-72 h-full bg-[var(--primary-accent)]/5 rounded-full blur-3xl pointer-events-none" />
            
            {/* Top row metadata */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--primary-accent)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--primary-accent)]" />
                </span>
                <span className="text-[10px] font-bold text-[var(--primary-accent)] uppercase tracking-wider">
                  CONTINUE WHERE YOU LEFT OFF
                </span>
              </div>
              <span className="text-[9px] px-2 py-0.5 rounded bg-[var(--primary-accent)]/15 text-[var(--primary-accent)] font-bold border border-[var(--primary-accent)]/30">
                {lastActivity.badge}
              </span>
            </div>

            {/* Core Activity Details & Action */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-[var(--gold-accent)] uppercase">
                    {lastActivity.moduleLabel}
                  </span>
                  <span className="text-[10px] text-[var(--fg-muted)]">• {lastActivity.estTime}</span>
                </div>
                <h2 className="text-base sm:text-lg font-extrabold text-[var(--fg-primary)] tracking-wide">
                  {lastActivity.title}
                </h2>
                <p className="text-xs text-[var(--fg-secondary)] font-sans leading-relaxed">
                  {lastActivity.subtitle}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleResumeActivity}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--primary-accent)] hover:bg-[var(--primary-hover)] text-white text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer group-hover:shadow-[0_0_20px_var(--primary-glow)]"
                >
                  <PlayCircle className="w-4 h-4 text-white" />
                  <span>{lastActivity.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>

            {/* Quick module jumps */}
            <div className="mt-4 pt-3 border-t border-[var(--canvas-border)]/40 flex items-center gap-2 text-[10px] text-[var(--fg-muted)] flex-wrap">
              <span className="font-bold text-[var(--fg-secondary)]">Quick Jump:</span>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("interview");
                  smoothScrollToId("suites-section", 76);
                }}
                className={`px-2.5 py-0.5 rounded-md ${GLASS_CHIP} hover:border-[var(--primary-accent)] hover:text-[var(--primary-accent)] hover:bg-[var(--canvas-surface)]/15 transition-colors cursor-pointer`}
              >
                Personal Interview
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("screening");
                  smoothScrollToId("suites-section", 76);
                }}
                className={`px-2.5 py-0.5 rounded-md ${GLASS_CHIP} hover:border-[var(--primary-accent)] hover:text-[var(--primary-accent)] hover:bg-[var(--canvas-surface)]/15 transition-colors cursor-pointer`}
              >
                Stage-1 Screening
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("psychology");
                  smoothScrollToId("suites-section", 76);
                }}
                className={`px-2.5 py-0.5 rounded-md ${GLASS_CHIP} hover:border-[var(--primary-accent)] hover:text-[var(--primary-accent)] hover:bg-[var(--canvas-surface)]/15 transition-colors cursor-pointer`}
              >
                Psychology (TAT/WAT)
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("gto");
                  smoothScrollToId("suites-section", 76);
                }}
                className={`px-2.5 py-0.5 rounded-md ${GLASS_CHIP} hover:border-[var(--primary-accent)] hover:text-[var(--primary-accent)] hover:bg-[var(--canvas-surface)]/15 transition-colors cursor-pointer`}
              >
                GTO Ground Tasks
              </button>
            </div>
          </div>
        )}

        {/* 3. SSB Practice Modules & Day-Wise Tabs */}
        <div id="suites-section" className="scroll-mt-[76px] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[var(--fg-muted)]">
                5-Day SSB Practice Modules
              </h2>
              <p className="text-[11px] text-[var(--fg-secondary)] font-sans">
                Practice Stage-1 screening and Stage-2 tasks organized across all five days at the Selection Board.
              </p>
            </div>

            <div className="text-[11px] font-bold text-[var(--gold-accent)] shrink-0">
              Day 1 to Day 4 Modules
            </div>
          </div>

          {/* Responsive Segmented Tabs Bar (4 Day-Wise Classifications) */}
          <div className={`grid grid-cols-2 lg:grid-cols-4 gap-1.5 p-1.5 rounded-xl ${GLASS_PANEL} w-full text-xs font-bold`}>
            <button
              type="button"
              onClick={() => setActiveTab("screening")}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg transition-all cursor-pointer ${
                activeTab === "screening"
                  ? "bg-[var(--primary-accent)] text-white shadow-sm"
                  : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--canvas-surface)]/15"
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Day 1: Screening</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("psychology")}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg transition-all cursor-pointer ${
                activeTab === "psychology"
                  ? "bg-[var(--primary-accent)] text-white shadow-sm"
                  : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--canvas-surface)]/15"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Day 2: Psychology</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("gto")}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg transition-all cursor-pointer ${
                activeTab === "gto"
                  ? "bg-[var(--primary-accent)] text-white shadow-sm"
                  : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--canvas-surface)]/15"
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Day 3-4: GTO</span>
            </button>

            {/* TAB 4: PERSONAL INTERVIEW */}
            <button
              type="button"
              onClick={() => setActiveTab("interview")}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg transition-all cursor-pointer ${
                activeTab === "interview"
                  ? "bg-[var(--primary-accent)] text-white shadow-sm"
                  : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--canvas-surface)]/15"
              }`}
            >
              <UserCheck className="w-3.5 h-3.5 text-[var(--gold-accent)]" />
              <span>Day 2-4: Interview</span>
            </button>
          </div>


          {/* VIEW B: PERSONAL INTERVIEW PRACTICE */}
          {activeTab === "interview" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* Senior Assessor Overview */}
              <div className={`p-4 sm:p-5 rounded-xl ${GLASS_PANEL}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 border-b border-[var(--canvas-border)]/45 pb-2.5">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-[var(--gold-accent)]" />
                    <span className="text-sm font-extrabold tracking-wide">
                      PERSONAL INTERVIEW (IO) OVERVIEW
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-[var(--fg-muted)]">
                    BRIGADIER / COLONEL ASSESSOR
                  </span>
                </div>

                <p className="text-xs text-[var(--fg-secondary)] font-sans leading-relaxed mb-4">
                  The Personal Interview checks all 15 Officer Like Qualities (OLQs) through natural conversation. The Interviewing Officer uses rapid-fire <strong className="text-[var(--fg-primary)]">CIQ sequences</strong> to understand your academic choices, family and friendships, general awareness, and clarity of thought under pressure.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                  <div className={`p-2.5 rounded-lg ${GLASS_SUBPANEL}`}>
                    <span className="text-[10px] text-[var(--primary-accent)] font-bold block mb-1">
                      FACTOR I: INTELLECT
                    </span>
                    <span className="text-[11px] text-[var(--fg-secondary)] block font-sans">
                      Academic performance, subject choices, and practical current affairs awareness.
                    </span>
                  </div>
                  <div className={`p-2.5 rounded-lg ${GLASS_SUBPANEL}`}>
                    <span className="text-[10px] text-[var(--military-olive)] font-bold block mb-1">
                      FACTOR II &amp; III: SOCIAL DYNAMICS
                    </span>
                    <span className="text-[11px] text-[var(--fg-secondary)] block font-sans">
                      Relations with family, teachers, and friends, team sports, and responsibilities handled.
                    </span>
                  </div>
                  <div className={`p-2.5 rounded-lg ${GLASS_SUBPANEL}`}>
                    <span className="text-[10px] text-[var(--gold-accent)] font-bold block mb-1">
                      FACTOR IV: DYNAMIC QUALITIES
                    </span>
                    <span className="text-[11px] text-[var(--fg-secondary)] block font-sans">
                      Determination under stress, clear decision-making, and conviction for service life.
                    </span>
                  </div>
                </div>
              </div>

              {/* Personalised Predicted Questions based on Candidate's PIQ */}
              <div className={`p-4 sm:p-5 rounded-xl border-2 border-dashed border-[var(--gold-accent)]/45 bg-[var(--canvas-surface)]/[0.04] backdrop-blur-[2px] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] space-y-4`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[var(--gold-accent)] animate-pulse" />
                    <span className="text-xs sm:text-sm font-extrabold tracking-wide">
                      PROBABLE IO QUESTIONS FOR {profile?.full_name?.toUpperCase() || "ASPIRANT"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[var(--gold-accent)]/15 text-[var(--gold-accent)] border border-[var(--gold-accent)]/30">
                      {predictedQuestions.length > 0 ? `${predictedQuestions.length} TAILORED QUESTIONS` : "PIQ REQUIRED"}
                    </span>
                    <Link
                      href="/profile#interview-questions"
                      className="text-[11px] text-[var(--primary-accent)] hover:underline font-bold flex items-center gap-1"
                    >
                      <span>Full PIQ Breakdown</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>

                {predictedQuestions.length > 0 ? (
                  <div className="space-y-2.5">
                    <p className="text-[11px] text-[var(--fg-muted)] font-sans">
                      Questions generated from your Form 107-A PIQ details. Click any card to review how to answer clearly:
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {predictedQuestions.slice(0, 4).map((q: string, idx: number) => (
                        <div 
                          key={idx}
                          onClick={() => setSelectedQuestion(q)}
                          className={`p-3 rounded-lg ${GLASS_SUBPANEL} hover:border-[var(--gold-accent)]/60 hover:bg-[var(--canvas-surface)]/10 transition-all cursor-pointer group flex flex-col justify-between`}
                        >
                          <div className="flex items-start gap-2 mb-2">
                            <span className="w-5 h-5 rounded bg-[var(--gold-accent)]/15 text-[var(--gold-accent)] flex items-center justify-center font-bold text-[10px] shrink-0">
                              {idx + 1}
                            </span>
                            <span className="text-xs font-semibold text-[var(--fg-primary)] line-clamp-2">
                              {q}
                            </span>
                          </div>
                          
                          <div className="flex items-center justify-between pt-2 border-t border-[var(--canvas-border)]/40 text-[10px] text-[var(--fg-muted)]">
                            <span className="font-mono text-[9px] uppercase">IO Question</span>
                            <span className="text-[var(--gold-accent)] font-bold group-hover:underline flex items-center gap-1">
                              Practice <ChevronRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className={`p-4 rounded-lg ${GLASS_SUBPANEL} text-center space-y-2`}>
                    <p className="text-xs text-[var(--fg-secondary)] font-sans">
                      Complete or scan your PIQ Form 107-A to generate probable interview questions tailored to your marks, hobbies, family background, and sports record.
                    </p>
                    <Link
                      href="/profile"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--primary-accent)] hover:bg-[var(--primary-hover)] text-white text-xs font-bold transition-all shadow-sm active:scale-95"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[var(--gold-accent)]" />
                      <span>Upload PIQ to Unlock Questions</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 4 Interactive Interview Drill Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* DRILL 1: CIQ RAPID FIRE */}
                <div className={`p-4 rounded-xl ${GLASS_PANEL} flex flex-col justify-between hover:border-[var(--primary-accent)]/60 transition-all`}>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-[var(--primary-accent)] uppercase">
                        Practice Set 1
                      </span>
                      <span className="text-[9px] px-2 py-0.5 rounded bg-[var(--primary-accent)]/15 text-[var(--primary-accent)] font-bold">
                        15 MINS
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-[var(--fg-primary)] mb-1.5 flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-orange-500" />
                      <span>CIQ 1 to 5 Rapid-Fire Sequences</span>
                    </h3>
                    <p className="text-xs text-[var(--fg-secondary)] font-sans leading-relaxed mb-3">
                      Practice remembering and answering multi-part question chains asked in one go by the Interviewing Officer, in order and without missing points.
                    </p>
                    <div className="space-y-1 text-[11px] text-[var(--fg-muted)] mb-4">
                      <div>• CIQ-1: Academics, Teachers, Score Fluctuations</div>
                      <div>• CIQ-2: Family Responsibilities &amp; Pocket Money</div>
                      <div>• CIQ-3: Friends, Hobbies &amp; Daily Routine</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleLaunchDrill("interview", "CIQ Rapid-Fire Practice", "15 mins")}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[var(--primary-accent)] hover:bg-[var(--primary-hover)] text-white text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>CIQ Practice (Coming Soon)</span>
                  </button>
                </div>

                {/* DRILL 2: VULNERABILITY DEFENSE */}
                <div className={`p-4 rounded-xl ${GLASS_PANEL} flex flex-col justify-between hover:border-[var(--gold-accent)]/60 transition-all`}>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-[var(--gold-accent)] uppercase">
                        Practice Set 2
                      </span>
                      <span className="text-[9px] px-2 py-0.5 rounded bg-[var(--gold-accent)]/15 text-[var(--gold-accent)] font-bold">
                        10 MINS
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-[var(--fg-primary)] mb-1.5 flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-[var(--gold-accent)]" />
                      <span>Cross-Questioning &amp; Weak Areas</span>
                    </h3>
                    <p className="text-xs text-[var(--fg-secondary)] font-sans leading-relaxed mb-3">
                      Prepare clear, honest explanations for tough follow-up questions around low marks, gap years, repeat attempts, or missed sports/NCC participation.
                    </p>
                    <div className="space-y-1 text-[11px] text-[var(--fg-muted)] mb-4">
                      <div>• Explaining Academic Drops Clearly</div>
                      <div>• Answering Why Armed Forces</div>
                      <div>• Self-Review for Repeaters</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleLaunchDrill("interview", "Cross-Questioning Prep", "10 mins")}
                    className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg ${GLASS_CHIP} hover:border-[var(--gold-accent)] hover:bg-[var(--canvas-surface)]/15 text-[var(--fg-primary)] text-xs font-bold transition-all active:scale-95 cursor-pointer`}
                  >
                    <PlayCircle className="w-3.5 h-3.5 text-[var(--gold-accent)]" />
                    <span>Cross-Exam Prep (Coming Soon)</span>
                  </button>
                </div>

                {/* DRILL 3: ARMED FORCES & GEOPOLITICS */}
                <div className={`p-4 rounded-xl ${GLASS_PANEL} flex flex-col justify-between hover:border-[var(--military-olive)]/60 transition-all`}>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-[var(--military-olive)] uppercase">
                        Practice Set 3
                      </span>
                      <span className="text-[9px] px-2 py-0.5 rounded bg-[var(--military-olive)]/15 text-[var(--military-olive)] font-bold">
                        12 MINS
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-[var(--fg-primary)] mb-1.5 flex items-center gap-1.5">
                      <Crosshair className="w-4 h-4 text-[var(--military-olive)]" />
                      <span>Defence Knowledge &amp; Current Affairs</span>
                    </h3>
                    <p className="text-xs text-[var(--fg-secondary)] font-sans leading-relaxed mb-3">
                      Brush up on service ranks, commands, core platforms, border geography, and recent national current affairs expected during interview questions.
                    </p>
                    <div className="space-y-1 text-[11px] text-[var(--fg-muted)] mb-4">
                      <div>• Army, Navy &amp; Air Force Equivalent Ranks</div>
                      <div>• Commands &amp; Operational Geography</div>
                      <div>• Recent Indigenous Defence Platforms</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleLaunchDrill("interview", "Defence Awareness Quiz", "12 mins")}
                    className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg ${GLASS_CHIP} hover:border-[var(--military-olive)] hover:bg-[var(--canvas-surface)]/15 text-[var(--fg-primary)] text-xs font-bold transition-all active:scale-95 cursor-pointer`}
                  >
                    <PlayCircle className="w-3.5 h-3.5 text-[var(--military-olive)]" />
                    <span>Defence Quiz (Coming Soon)</span>
                  </button>
                </div>

                {/* DRILL 4: MOTIVATION & SELF-KNOWLEDGE */}
                <div className={`p-4 rounded-xl ${GLASS_PANEL} flex flex-col justify-between hover:border-[var(--primary-accent)]/60 transition-all`}>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-[var(--primary-accent)] uppercase">
                        Practice Set 4
                      </span>
                      <span className="text-[9px] px-2 py-0.5 rounded bg-[var(--primary-accent)]/15 text-[var(--primary-accent)] font-bold">
                        8 MINS
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-[var(--fg-primary)] mb-1.5 flex items-center gap-1.5">
                      <Target className="w-4 h-4 text-[var(--primary-accent)]" />
                      <span>Self-Awareness &amp; Career Goals</span>
                    </h3>
                    <p className="text-xs text-[var(--fg-secondary)] font-sans leading-relaxed mb-3">
                      Structure grounded, honest answers to core interview questions: strengths, weaknesses you are improving, and practical backup career plans.
                    </p>
                    <div className="space-y-1 text-[11px] text-[var(--fg-muted)] mb-4">
                      <div>• Practical Backup Career Plan</div>
                      <div>• Real Strengths &amp; Areas of Growth</div>
                      <div>• Clear Reasons for Joining the Forces</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleLaunchDrill("interview", "Self-Awareness Prep", "8 mins")}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[var(--primary-accent)] hover:bg-[var(--primary-hover)] text-white text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>Self-Awareness (Coming Soon)</span>
                  </button>
                </div>

              </div>

            </div>
          )}

          {/* VIEW C: SCREENING WING - DUAL COLUMN ARCHITECTURE (LEGACY LEFT vs NEW RIGHT) */}
          {activeTab === "screening" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* Official Operational Advisory Banner */}
              <div className={`p-4 sm:p-5 rounded-2xl ${GLASS_PANEL} border-[var(--gold-accent)]/40 relative overflow-hidden`}>
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[var(--gold-accent)]/15 border border-[var(--gold-accent)]/30 flex items-center justify-center text-[var(--gold-accent)] shrink-0 mt-0.5">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-[var(--gold-accent)] uppercase tracking-wider">
                        STAGE-1 SCREENING NOTE
                      </span>
                      <span className="text-[9px] px-2 py-0.5 rounded bg-[var(--gold-accent)]/15 text-[var(--gold-accent)] font-bold border border-[var(--gold-accent)]/30">
                        BOTH FORMATS SUPPORTED
                      </span>
                    </div>
                    <p className="text-xs text-[var(--fg-secondary)] font-sans leading-relaxed">
                      The <strong>New System (CSSS + OPAM)</strong> is being tested in trial batches at select centres, while the <strong>Standard System (OIR + PPDT)</strong> remains in active use across selection boards. Practice both so you are ready either way.
                    </p>
                  </div>
                </div>
              </div>

              {/* Dual-Column Symmetrical Viewport */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* LEFT COLUMN: STANDARD LEGACY SCREENING (OIR + PPDT) */}
                <div className={`p-5 sm:p-6 rounded-2xl ${GLASS_PANEL} border-[var(--primary-accent)]/40 flex flex-col justify-between relative overflow-hidden group space-y-6`}>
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
                            STANDARD SCREENING (OIR + PPDT)
                          </h2>
                          <span className="text-[9px] text-[var(--primary-accent)] font-bold tracking-wider uppercase block">
                            Active Across All Selection Boards
                          </span>
                        </div>
                      </div>

                      <span className="text-[9px] font-bold px-2.5 py-1 rounded-full bg-[var(--military-olive)]/15 text-[var(--military-olive)] border border-[var(--military-olive)]/30">
                        PRIMARY STANDARD
                      </span>
                    </div>

                    <p className="text-xs text-[var(--fg-secondary)] font-sans leading-relaxed mb-5">
                      Followed across Prayagraj (Allahabad), Bhopal, Bengaluru, Kapurthala, Gandhinagar, Varanasi, Dehradun, Coimbatore, Visakhapatnam, and Kolkata.
                    </p>

                    {/* Sub-Module 1: OIR Simulator */}
                    <div className={`p-4 rounded-xl ${GLASS_SUBPANEL} space-y-3 mb-4`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Terminal className="w-4 h-4 text-[var(--primary-accent)]" />
                          <span className="text-xs font-bold text-[var(--fg-primary)]">
                            Part 1: Officer Intelligence Rating (OIR)
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-[var(--primary-accent)] font-bold">
                          Verbal &amp; Non-Verbal
                        </span>
                      </div>

                      <div className="space-y-1.5 text-[11px] font-sans leading-relaxed">
                        <p className="text-[var(--fg-secondary)]">
                          <strong className="text-[var(--fg-primary)]">What to Expect:</strong> 40–50 verbal and non-verbal reasoning problems solved under strict booklet time limits (approx. 17–30 mins).
                        </p>
                        <p className="text-[var(--fg-muted)]">
                          <strong className="text-[var(--fg-primary)]">Assessor Check:</strong> Measures accuracy and reasoning speed under time pressure to calculate your OIR Grade from 1 to 5.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                        <div className={`p-2 rounded ${GLASS_CHIP}`}>
                          <span className="text-[var(--fg-muted)] block">FOCUS AREAS</span>
                          <span className="font-bold text-[var(--fg-primary)]">Logical &amp; Spatial Speed</span>
                        </div>
                        <div className={`p-2 rounded ${GLASS_CHIP}`}>
                          <span className="text-[var(--fg-muted)] block">OUTPUT SCORE</span>
                          <span className="font-bold text-[var(--primary-accent)]">OIR Grade 1 to 5</span>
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
                    <div className={`p-4 rounded-xl ${GLASS_SUBPANEL} space-y-3`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-[var(--gold-accent)]" />
                          <span className="text-xs font-bold text-[var(--fg-primary)]">
                            Part 2: PPDT (Picture Perception &amp; Discussion)
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-[var(--gold-accent)] font-bold">
                          Observation &amp; Story
                        </span>
                      </div>

                      <div className="space-y-1.5 text-[11px] font-sans leading-relaxed">
                        <p className="text-[var(--fg-secondary)]">
                          <strong className="text-[var(--fg-primary)]">What to Expect:</strong> 30s view of a hazy picture, 1 min to fill the character box (age, sex, mood &amp; action), then 4 mins to write your story.
                        </p>
                        <p className="text-[var(--fg-muted)]">
                          <strong className="text-[var(--gold-accent)]">Assessor Check:</strong> How clearly you notice details and plan a practical action. <span className="text-[var(--fg-primary)] font-semibold">No single theme is right or wrong</span>—just stay realistic and constructive.
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 text-[10px] text-[var(--fg-muted)] flex-wrap">
                        <span className={`px-2 py-0.5 rounded ${GLASS_CHIP}`}>
                          30s Picture View
                        </span>
                        <span className={`px-2 py-0.5 rounded ${GLASS_CHIP}`}>
                          4 Min Story Timer
                        </span>
                        <span className={`px-2 py-0.5 rounded ${GLASS_CHIP}`}>
                          Upload Sheet or Type
                        </span>
                      </div>

                      <Link
                        href="/screening/ppdt"
                        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg ${GLASS_CHIP} hover:border-[var(--gold-accent)] hover:bg-[var(--canvas-surface)]/15 text-[var(--fg-primary)] text-xs font-bold transition-all active:scale-95`}
                      >
                        <PlayCircle className="w-4 h-4 text-[var(--gold-accent)]" />
                        <span>Launch PPDT Simulator</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="pt-2 text-[10px] text-[var(--fg-muted)] flex items-center justify-between border-t border-[var(--canvas-border)]/45">
                    <span>Timed OIR Booklets &amp; PPDT Practice Slides</span>
                    <span className="text-emerald-500 font-bold">Ready to Practice</span>
                  </div>
                </div>

                {/* RIGHT COLUMN: NEW DIPR SYSTEM (CSSS + OPAM COMPUTERIZED) */}
                <div className={`p-5 sm:p-6 rounded-2xl ${GLASS_PANEL} flex flex-col justify-between relative overflow-hidden group space-y-6`}>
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
                            NEW DIPR COMPUTERISED TRIALS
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
                      Computer-based screening trial developed by DIPR (DRDO) and conducted at select Selection Board computer labs.
                    </p>

                    {/* Sub-Module 1: CSSS Cognitive Battery */}
                    <div className={`p-4 rounded-xl ${GLASS_SUBPANEL} space-y-3 mb-4`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-emerald-500" />
                          <span className="text-xs font-bold text-[var(--fg-primary)]">
                            Part 1: CSSS Cognitive Test
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-emerald-500 font-bold">
                          Memory, Spatial &amp; Audio
                        </span>
                      </div>

                      <div className="space-y-1.5 text-[11px] font-sans leading-relaxed">
                        <p className="text-[var(--fg-secondary)]">
                          <strong className="text-[var(--fg-primary)]">What to Expect:</strong> Timed computer questions across working memory flashes, 3D cube folding, visual speed, and headphone tone checks under 16–30s limits with no going back.
                        </p>
                        <p className="text-[var(--fg-muted)]">
                          <strong className="text-emerald-500">Assessor Check:</strong> Measures attention, quick recall, and processing speed when questions advance automatically.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                        <div className={`p-2 rounded ${GLASS_CHIP}`}>
                          <span className="text-[var(--fg-muted)] block">SUBTESTS</span>
                          <span className="font-bold text-emerald-500">Memory, Spatial &amp; Audio</span>
                        </div>
                        <div className={`p-2 rounded ${GLASS_CHIP}`}>
                          <span className="text-[var(--fg-muted)] block">PACING</span>
                          <span className="font-bold text-[var(--fg-primary)]">16–30s Auto-Advance</span>
                        </div>
                      </div>

                      <Link
                        href="/screening/csss"
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
                      >
                        <PlayCircle className="w-4 h-4" />
                        <span>Start CSSS Cognitive Test</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    {/* Sub-Module 2: OPAM Psychometric Measure */}
                    <div className={`p-4 rounded-xl ${GLASS_SUBPANEL} space-y-3`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Award className="w-4 h-4 text-emerald-500" />
                          <span className="text-xs font-bold text-[var(--fg-primary)]">
                            Part 2: OPAM Psychometrics
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-emerald-500 font-bold">
                          15 OLQs &amp; Consistency
                        </span>
                      </div>

                      <div className="space-y-1.5 text-[11px] font-sans leading-relaxed">
                        <p className="text-[var(--fg-secondary)]">
                          <strong className="text-[var(--fg-primary)]">What to Expect:</strong> Timed personality statements, forced-choice questions, and everyday decisions completed in quick succession.
                        </p>
                        <p className="text-[var(--fg-muted)]">
                          <strong className="text-emerald-500">Assessor Check:</strong> Compares paired questions for consistency across the 15 OLQs and spots overly idealized &ldquo;too good to be true&rdquo; answers.
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 text-[10px] text-[var(--fg-muted)] flex-wrap">
                        <span className={`px-2 py-0.5 rounded ${GLASS_CHIP}`}>
                          15 OLQ Profile
                        </span>
                        <span className={`px-2 py-0.5 rounded ${GLASS_CHIP}`}>
                          Consistency Checks
                        </span>
                        <span className={`px-2 py-0.5 rounded ${GLASS_CHIP}`}>
                          20s Question Timer
                        </span>
                      </div>

                      <Link
                        href="/screening/opam"
                        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg ${GLASS_CHIP} hover:border-emerald-500 hover:bg-[var(--canvas-surface)]/15 text-[var(--fg-primary)] text-xs font-bold transition-all active:scale-95 cursor-pointer`}
                      >
                        <PlayCircle className="w-4 h-4 text-emerald-500" />
                        <span>Start OPAM Assessment</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="pt-2 text-[10px] text-[var(--fg-muted)] flex items-center justify-between border-t border-[var(--canvas-border)]/45">
                    <span>3 Full Practice Sets Available Each</span>
                    <span className="text-emerald-500 font-bold">Ready to Practice</span>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* VIEW D: PSYCHOLOGY WING */}
          {activeTab === "psychology" && (
            <div className={`p-6 rounded-xl ${GLASS_PANEL} space-y-6 animate-in fade-in duration-200`}>
              <div className="flex items-center justify-between border-b border-[var(--canvas-border)]/45 pb-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[var(--military-olive)]" />
                  <span className="text-sm font-extrabold tracking-wide">
                    STAGE-2 PSYCHOLOGY TESTS
                  </span>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[var(--military-olive)]/15 text-[var(--military-olive)]">
                  DAY 2 SELECTION
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className={`p-4 rounded-lg ${GLASS_SUBPANEL} flex flex-col justify-between`}>
                  <div>
                    <span className="text-xs font-bold text-[var(--military-olive)] block mb-1">TAT (Thematic Apperception)</span>
                    <p className="text-[11px] text-[var(--fg-muted)] font-sans mb-3">
                      11 picture slides + 1 blank slide. 30 seconds viewing and 4 minutes per story.
                    </p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => handleLaunchDrill("psychology", "TAT Practice Module", "50 mins")}
                    className="w-full py-2 rounded bg-[var(--military-olive)] text-white text-xs font-bold hover:opacity-90 transition-all cursor-pointer"
                  >
                    TAT (Coming Soon)
                  </button>
                </div>

                <div className={`p-4 rounded-lg ${GLASS_SUBPANEL} flex flex-col justify-between`}>
                  <div>
                    <span className="text-xs font-bold text-[var(--military-olive)] block mb-1">WAT (Word Association)</span>
                    <p className="text-[11px] text-[var(--fg-muted)] font-sans mb-3">
                      60 everyday words shown for 15 seconds each to write natural first-thought sentences.
                    </p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => handleLaunchDrill("psychology", "WAT 60-Word Timer", "15 mins")}
                    className="w-full py-2 rounded bg-[var(--military-olive)] text-white text-xs font-bold hover:opacity-90 transition-all cursor-pointer"
                  >
                    WAT (Coming Soon)
                  </button>
                </div>

                <div className={`p-4 rounded-lg ${GLASS_SUBPANEL} flex flex-col justify-between`}>
                  <div>
                    <span className="text-xs font-bold text-[var(--military-olive)] block mb-1">SRT (Situation Reaction)</span>
                    <p className="text-[11px] text-[var(--fg-muted)] font-sans mb-3">
                      60 practical situations in 30 minutes testing spontaneous reaction and common sense.
                    </p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => handleLaunchDrill("psychology", "SRT 60-Situation Practice", "30 mins")}
                    className="w-full py-2 rounded bg-[var(--military-olive)] text-white text-xs font-bold hover:opacity-90 transition-all cursor-pointer"
                  >
                    SRT (Coming Soon)
                  </button>
                </div>

                <div className={`p-4 rounded-lg ${GLASS_SUBPANEL} flex flex-col justify-between`}>
                  <div>
                    <span className="text-xs font-bold text-[var(--military-olive)] block mb-1">SD (Self-Description)</span>
                    <p className="text-[11px] text-[var(--fg-muted)] font-sans mb-3">
                      5 paragraphs covering Parents, Teachers, Friends, Self, and Future Goals in 15 minutes.
                    </p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => handleLaunchDrill("psychology", "SD 5-Paragraph Practice", "15 mins")}
                    className="w-full py-2 rounded bg-[var(--military-olive)] text-white text-xs font-bold hover:opacity-90 transition-all cursor-pointer"
                  >
                    SD (Coming Soon)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* VIEW E: GTO GROUND TASKS WING */}
          {activeTab === "gto" && (
            <div className={`p-6 rounded-xl ${GLASS_PANEL} space-y-6 animate-in fade-in duration-200`}>
              <div className="flex items-center justify-between border-b border-[var(--canvas-border)]/45 pb-3">
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-[var(--gold-accent)]" />
                  <span className="text-sm font-extrabold tracking-wide">
                    STAGE-2 GTO OUTDOOR &amp; GROUP TASKS
                  </span>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[var(--gold-accent)]/15 text-[var(--gold-accent)]">
                  DAY 3 &amp; 4 SELECTION
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`p-4 rounded-lg ${GLASS_SUBPANEL} space-y-2 flex flex-col justify-between`}>
                  <div>
                    <span className="text-xs font-bold text-[var(--gold-accent)] block mb-1">1. GPE (Group Planning Exercise)</span>
                    <p className="text-[11px] text-[var(--fg-muted)] font-sans">
                      Sand-model problem solving with distances, time calculation, multiple tasks, and team coordination.
                    </p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => handleLaunchDrill("gto", "GPE Map Exercise", "25 mins")}
                    className="w-full mt-2 py-2 rounded bg-[var(--gold-accent)] text-white text-xs font-bold hover:opacity-90 transition-all cursor-pointer"
                  >
                    GPE (Coming Soon)
                  </button>
                </div>

                <div className={`p-4 rounded-lg ${GLASS_SUBPANEL} space-y-2 flex flex-col justify-between`}>
                  <div>
                    <span className="text-xs font-bold text-[var(--gold-accent)] block mb-1">2. PGT, HGT &amp; Command Task</span>
                    <p className="text-[11px] text-[var(--fg-muted)] font-sans">
                      Understanding leverage, rope knots, plank placement, and Red/Blue/White obstacle rules.
                    </p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => handleLaunchDrill("gto", "PGT Obstacle Guide", "15 mins")}
                    className="w-full mt-2 py-2 rounded bg-[var(--gold-accent)] text-white text-xs font-bold hover:opacity-90 transition-all cursor-pointer"
                  >
                    PGT Guide (Coming Soon)
                  </button>
                </div>

                <div className={`p-4 rounded-lg ${GLASS_SUBPANEL} space-y-2 flex flex-col justify-between`}>
                  <div>
                    <span className="text-xs font-bold text-[var(--gold-accent)] block mb-1">3. Lecturette &amp; Group Discussion</span>
                    <p className="text-[11px] text-[var(--fg-muted)] font-sans">
                      Topic cards and clear 3-minute speaking structures for social and current-affairs subjects.
                    </p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => handleLaunchDrill("gto", "Lecturette Topic Practice", "15 mins")}
                    className={`w-full mt-2 py-2 rounded ${GLASS_CHIP} text-[var(--fg-primary)] text-xs font-bold hover:border-[var(--gold-accent)] hover:bg-[var(--canvas-surface)]/15 transition-all cursor-pointer`}
                  >
                    Lecturette (Coming Soon)
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* 4. Candidate PIQ Dossier & Review Panel */}
        <div className={`p-4 sm:p-5 rounded-xl ${GLASS_PANEL}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[var(--canvas-border)]/45">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[var(--primary-accent)]" />
              <div>
                <h3 className="text-xs sm:text-sm font-extrabold tracking-wide">
                  PIQ FORM 107-A &amp; INTERVIEW READINESS
                </h3>
                <span className="text-[10px] text-[var(--fg-muted)]">
                  Services Selection Board Questionnaire No. 107-A (Revised)
                </span>
              </div>
            </div>

            <Link
              href="/profile"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${GLASS_CHIP} hover:border-[var(--primary-accent)] hover:bg-[var(--canvas-surface)]/15 text-xs font-bold text-[var(--primary-accent)] transition-all shrink-0`}
            >
              <span>{assessment ? "View Full PIQ Review" : "Complete / Scan PIQ"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {assessment ? (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className={`p-3 rounded-lg ${GLASS_SUBPANEL}`}>
                <span className="text-[10px] text-[var(--fg-muted)] block">PIQ REVIEW SCORE</span>
                <span className="text-xl font-extrabold text-[var(--primary-accent)]">
                  {assessment.piq_score} <span className="text-xs text-[var(--fg-muted)] font-normal">/ 100</span>
                </span>
                <span className="text-[10px] block font-bold text-[var(--military-olive)] mt-0.5">
                  {assessment.overall_verdict}
                </span>
              </div>

              <div className={`p-3 rounded-lg ${GLASS_SUBPANEL}`}>
                <span className="text-[10px] text-[var(--fg-muted)] block">KEY STRENGTH</span>
                <span className="text-xs font-bold text-[var(--fg-primary)] line-clamp-2 mt-1">
                  {assessment.key_strengths?.[0] || "Academic & Sports Foundation"}
                </span>
              </div>

              <div className={`p-3 rounded-lg ${GLASS_SUBPANEL}`}>
                <span className="text-[10px] text-[var(--fg-muted)] block">INTERVIEW FOCUS AREA</span>
                <span className="text-xs font-bold text-[var(--gold-accent)] line-clamp-2 mt-1">
                  {assessment.vulnerabilities_and_red_flags?.[0] || "Prepare follow-ups on CIQ-2 questions"}
                </span>
              </div>

              <div className={`p-3 rounded-lg ${GLASS_SUBPANEL} flex flex-col justify-between`}>
                <div>
                  <span className="text-[10px] text-[var(--fg-muted)] block">PROBABLE QUESTIONS</span>
                  <span className="text-sm font-extrabold text-[var(--fg-primary)]">
                    {predictedQuestions.length} Questions Ready
                  </span>
                </div>
                <Link
                  href="/profile#interview-questions"
                  className="text-[10px] font-bold text-[var(--primary-accent)] hover:underline flex items-center gap-1 mt-1"
                >
                  Review Questions <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ) : (
            <div className={`mt-4 p-4 rounded-lg bg-[var(--canvas-surface)]/[0.04] backdrop-blur-[1.5px] border border-dashed border-[var(--canvas-border)]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
              <div>
                <span className="text-xs font-bold text-[var(--fg-primary)] block">
                  Complete Your PIQ to See Probable IO Questions
                </span>
                <p className="text-[11px] text-[var(--fg-muted)] font-sans mt-0.5">
                  Fill out or upload your Form 107-A scan (PDF or Photo) to check gaps early and generate interview questions based on your background.
                </p>
              </div>
              <Link
                href="/profile"
                className="px-4 py-2 rounded-lg bg-[var(--primary-accent)] hover:bg-[var(--primary-hover)] text-white text-xs font-bold shrink-0 text-center transition-all shadow-sm"
              >
                Open PIQ Form 107-A
              </Link>
            </div>
          )}
        </div>

      </main>

      {/* Interactive Practice Modal for Predicted Question */}
      {selectedQuestion && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-lg rounded-2xl border border-[var(--canvas-border)]/60 bg-[var(--canvas-bg)]/90 backdrop-blur-xl p-5 sm:p-6 shadow-2xl space-y-4 font-mono">
            <div className="flex items-center justify-between border-b border-[var(--canvas-border)]/50 pb-3">
              <div className="flex items-center gap-2">
                <MessageSquareQuote className="w-4 h-4 text-[var(--gold-accent)]" />
                <span className="text-xs font-extrabold text-[var(--fg-primary)] uppercase">
                  Personal Interview Question Practice
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedQuestion(null)}
                className={`text-xs text-[var(--fg-muted)] hover:text-[var(--fg-primary)] px-2 py-1 rounded ${GLASS_CHIP} cursor-pointer`}
              >
                ESC
              </button>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] text-[var(--fg-muted)] uppercase tracking-wider block">
                Question From Your PIQ:
              </span>
              <p className={`text-sm font-bold text-[var(--fg-primary)] leading-relaxed ${GLASS_SUBPANEL} p-3 rounded-xl font-sans`}>
                &ldquo;{selectedQuestion}&rdquo;
              </p>
            </div>

            <div className="space-y-1.5 text-xs text-[var(--fg-secondary)] font-sans">
              <span className="text-[11px] font-bold text-[var(--gold-accent)] uppercase font-mono block">
                Interview Tip:
              </span>
              <p className="text-[11px] leading-relaxed">
                Keep eye contact, stay calm without getting defensive, give a direct factual answer first, and ensure every detail aligns honestly with what you wrote in Form 107-A.
              </p>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedQuestion(null)}
                className={`px-4 py-2 rounded-lg ${GLASS_CHIP} text-xs font-bold hover:bg-[var(--canvas-surface)]/15 cursor-pointer`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}