"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Edit3, LogOut, Terminal } from "lucide-react";
import CrossedSwords from "@/components/CrossedSwords";
import ThemeToggle from "@/components/ThemeToggle";
import DashboardTab, { type PortalTabId } from "@/components/portal/DashboardTab";
import ScreeningHubTab from "@/components/portal/ScreeningHubTab";
import ProfileTab from "@/components/portal/ProfileTab";
import { supabase } from "@/lib/supabaseClient";
import { clearCandidateLocalState, signOutCandidate, syncActiveUserStorage } from "@/lib/authClient";
import { getDynamicOfficerGreeting } from "@/lib/greeting";
import {
  type PiqAssessment,
  type PiqFormData,
  type UserProfile,
  DEFAULT_EDUCATION_RECORDS,
  INITIAL_PIQ_DATA,
  normalizeDobForInput,
} from "@/types/piq";

interface PortalWorkspaceProps {
  initialTab: PortalTabId;
}

const PORTAL_TABS: Array<{ id: PortalTabId; label: string; shortLabel: string; href: string }> = [
  { id: "dashboard", label: "Candidate Dashboard", shortLabel: "Dashboard", href: "/dashboard" },
  { id: "screening", label: "Screening Hub", shortLabel: "Screening", href: "/screening" },
  { id: "profile", label: "PIQ Form", shortLabel: "PIQ Form", href: "/profile" },
];

const TAB_ORDER: PortalTabId[] = ["dashboard", "screening", "profile"];

const TAB_HREF_MAP: Record<PortalTabId, string> = {
  dashboard: "/dashboard",
  screening: "/screening",
  profile: "/profile",
};

const portalPageVariants = {
  enter: (dir: number) => ({
    x: dir >= 0 ? "12%" : "-12%",
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir >= 0 ? "-12%" : "12%",
    opacity: 0,
  }),
};

function pathToTab(pathname: string): PortalTabId {
  if (pathname.startsWith("/screening")) return "screening";
  if (pathname.startsWith("/profile")) return "profile";
  return "dashboard";
}

function countMeaningfulFields(d?: Partial<PiqFormData> | null): number {
  if (!d || typeof d !== "object") return 0;
  let count = 0;
  if (d.full_name && d.full_name.trim()) count++;
  if (d.father_name && d.father_name.trim()) count++;
  if (d.max_residence_place && d.max_residence_place.trim()) count++;
  if (d.present_residence_place && d.present_residence_place.trim()) count++;
  if (d.perm_residence_place && d.perm_residence_place.trim()) count++;
  if (d.hobbies && d.hobbies.trim()) count++;
  if (d.extra_curricular && d.extra_curricular.trim()) count++;
  if (Array.isArray(d.family_members) && d.family_members.length > 0) count += d.family_members.length * 2;
  if (Array.isArray(d.education_records) && d.education_records.length > 0) count += d.education_records.length * 2;
  if (Array.isArray(d.sports_records) && d.sports_records.length > 0) count += d.sports_records.length * 2;
  if (Array.isArray(d.ssb_attempts) && d.ssb_attempts.length > 0) count += d.ssb_attempts.length * 2;
  return count;
}

export default function PortalWorkspace({ initialTab }: PortalWorkspaceProps) {
  const router = useRouter();
  const [{ tab: activeTab, dir: pageDirection }, setNavState] = useState<{
    tab: PortalTabId;
    dir: number;
  }>({ tab: initialTab, dir: 0 });

  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [piqData, setPiqData] = useState<PiqFormData>(INITIAL_PIQ_DATA);
  const [assessment, setAssessment] = useState<PiqAssessment | null>(null);
  const [completionPct, setCompletionPct] = useState(30);
  const [hasUploadedData, setHasUploadedData] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const navigateTab = useCallback((nextTab: PortalTabId) => {
    setMenuOpen(false);
    setNavState((prev) => {
      if (prev.tab === nextTab) {
        if (typeof window !== "undefined") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return prev;
      }

      const prevIdx = TAB_ORDER.indexOf(prev.tab);
      const nextIdx = TAB_ORDER.indexOf(nextTab);
      const dir = nextIdx > prevIdx ? 1 : -1;

      if (typeof window !== "undefined") {
        window.history.pushState(
          { ...(window.history.state || {}), portalTab: nextTab },
          "",
          TAB_HREF_MAP[nextTab]
        );
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }

      return { tab: nextTab, dir };
    });
  }, []);

  // Support browser back/forward navigation between /dashboard, /screening, /profile
  useEffect(() => {
    const handlePopState = () => {
      const nextTab = pathToTab(window.location.pathname);
      setNavState((prev) => {
        if (prev.tab === nextTab) return prev;
        const dir = TAB_ORDER.indexOf(nextTab) > TAB_ORDER.indexOf(prev.tab) ? 1 : -1;
        return { tab: nextTab, dir };
      });
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Close profile dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Authoritative candidate session + PIQ dossier bootstrap
  useEffect(() => {
    let active = true;

    async function loadPortalData() {
      const loginNext = encodeURIComponent(TAB_HREF_MAP[initialTab]);
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!active) return;

        if (!user) {
          clearCandidateLocalState();
          router.replace(`/login?next=${loginNext}`);
          return;
        }

        syncActiveUserStorage(user.id);
        setUserId(user.id);

        let activeProfile: UserProfile = {
          id: user.id,
          email: user.email || "",
          full_name: user.user_metadata?.full_name || "Aspirant",
          target_entry: user.user_metadata?.target_entry || "CDS",
          gender: null,
          profile_completion_pct: 30,
        };

        const { data } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .maybeSingle();

        if (!active) return;

        let remotePiqData: Partial<PiqFormData> | null = null;
        let remoteAssessment: PiqAssessment | null = null;

        if (data) {
          activeProfile = data;
          if (data.piq_data) {
            if (typeof data.piq_data === "object" && data.piq_data !== null) {
              remotePiqData = data.piq_data as Partial<PiqFormData>;
            } else if (typeof data.piq_data === "string") {
              try {
                remotePiqData = JSON.parse(data.piq_data) as Partial<PiqFormData>;
              } catch {
                // ignore
              }
            }
          }
          if (data.piq_assessment) {
            if (typeof data.piq_assessment === "object" && data.piq_assessment !== null) {
              remoteAssessment = data.piq_assessment as PiqAssessment;
            } else if (typeof data.piq_assessment === "string") {
              try {
                remoteAssessment = JSON.parse(data.piq_assessment) as PiqAssessment;
              } catch {
                // ignore
              }
            }
          }
        }

        const remoteCount = countMeaningfulFields(remotePiqData);

        let localPiqData: Partial<PiqFormData> | null = null;
        try {
          const cachedPiq = localStorage.getItem("ssb_candidate_piq_data");
          if (cachedPiq) localPiqData = JSON.parse(cachedPiq) as Partial<PiqFormData>;
        } catch {
          localPiqData = null;
        }
        const localCount = countMeaningfulFields(localPiqData);

        let resolvedPiq: PiqFormData;
        let uploaded = Boolean(data?.last_piq_uploaded_at || remoteCount > 0 || remoteAssessment);

        if (remoteCount > 0) {
          resolvedPiq = {
            ...INITIAL_PIQ_DATA,
            ...remotePiqData,
            full_name: activeProfile.full_name || remotePiqData?.full_name || "",
            target_entry: activeProfile.target_entry || remotePiqData?.target_entry || "CDS",
            dob: normalizeDobForInput(activeProfile.dob || remotePiqData?.dob) || "",
            gender:
              (activeProfile.gender as "male" | "female") || remotePiqData?.gender || "male",
            education_records:
              remotePiqData?.education_records && remotePiqData.education_records.length > 0
                ? remotePiqData.education_records
                : DEFAULT_EDUCATION_RECORDS,
            family_members: remotePiqData?.family_members || [],
            sports_records: remotePiqData?.sports_records || [],
            ssb_attempts: remotePiqData?.ssb_attempts || [],
          };
          localStorage.setItem("ssb_candidate_piq_data", JSON.stringify(resolvedPiq));
          uploaded = true;
        } else if (localCount > 0 && localPiqData) {
          resolvedPiq = {
            ...INITIAL_PIQ_DATA,
            ...localPiqData,
            full_name: localPiqData.full_name || activeProfile.full_name || "",
            target_entry: localPiqData.target_entry || activeProfile.target_entry || "CDS",
            dob: normalizeDobForInput(localPiqData.dob || activeProfile.dob) || "",
            gender:
              (localPiqData.gender as "male" | "female") ||
              (activeProfile.gender as "male" | "female") ||
              "male",
            education_records:
              localPiqData.education_records && localPiqData.education_records.length > 0
                ? localPiqData.education_records
                : DEFAULT_EDUCATION_RECORDS,
            family_members: localPiqData.family_members || [],
            sports_records: localPiqData.sports_records || [],
            ssb_attempts: localPiqData.ssb_attempts || [],
          };
          uploaded = true;

          try {
            await supabase
              .from("profiles")
              .update({
                full_name: resolvedPiq.full_name,
                target_entry: resolvedPiq.target_entry,
                dob: resolvedPiq.dob ? normalizeDobForInput(resolvedPiq.dob) : null,
                profile_completion_pct: 100,
                piq_data: resolvedPiq,
                updated_at: new Date().toISOString(),
              })
              .eq("id", user.id);
          } catch {
            // ignore auto-heal failure
          }
        } else {
          resolvedPiq = {
            ...INITIAL_PIQ_DATA,
            full_name: activeProfile.full_name || "",
            target_entry: activeProfile.target_entry || "CDS",
            dob: normalizeDobForInput(activeProfile.dob) || "",
            gender: (activeProfile.gender as "male" | "female") || "male",
            education_records: DEFAULT_EDUCATION_RECORDS,
          };
        }

        let resolvedAssessment = remoteAssessment;
        if (!resolvedAssessment) {
          try {
            const cachedAss = localStorage.getItem("ssb_candidate_piq_assessment");
            if (cachedAss) {
              resolvedAssessment = JSON.parse(cachedAss) as PiqAssessment;
            }
          } catch {
            // ignore
          }
        } else {
          localStorage.setItem("ssb_candidate_piq_assessment", JSON.stringify(resolvedAssessment));
        }

        if (resolvedAssessment) {
          uploaded = true;
        }
        if (uploaded) {
          localStorage.setItem("ssb_candidate_piq_uploaded", "true");
        }

        const computedPct = Math.max(
          activeProfile.profile_completion_pct || 30,
          resolvedAssessment ? 100 : remoteCount > 0 || localCount > 0 ? 90 : 30
        );

        setProfile(activeProfile);
        setPiqData(resolvedPiq);
        setAssessment(resolvedAssessment);
        setCompletionPct(computedPct);
        setHasUploadedData(uploaded);
        setLoading(false);
      } catch (err) {
        console.error("[PortalWorkspace] Load failed:", err);
        if (active) {
          clearCandidateLocalState();
          router.replace(`/login?next=${loginNext}`);
        }
      }
    }

    void loadPortalData();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" || !session?.user) {
        clearCandidateLocalState();
        router.replace(`/login?next=${encodeURIComponent(TAB_HREF_MAP[initialTab])}`);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [initialTab, router]);

  const handleLogout = async () => {
    await signOutCandidate((path) => router.replace(path));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center font-mono text-xs text-[var(--fg-muted)] gap-3">
        <CrossedSwords className="w-8 h-8 text-[var(--primary-accent)] animate-pulse" />
        <span className="tracking-widest uppercase">LOADING CANDIDATE PORTAL...</span>
      </div>
    );
  }

  const displayName = piqData.full_name || profile?.full_name || "Aspirant";
  const displayGender = piqData.gender || profile?.gender;
  const targetEntry = piqData.target_entry || profile?.target_entry || "CDS";
  const greeting = getDynamicOfficerGreeting(displayName, displayGender);
  const piqScore = assessment?.piq_score ?? null;

  return (
    <div className="min-h-screen flex flex-col font-mono text-[var(--fg-primary)]">
      {/* Persistent Top Portal Navbar (Dead-Center Tab Switcher across all 3 pages) */}
      <header className="sticky top-0 z-40 px-4 sm:px-8 py-3.5 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-3">
          {/* Left: Brand Pill */}
          <div className="justify-self-start flex items-center">
            <Link
              href="/"
              className="pointer-events-auto flex items-center gap-2.5 px-3 py-1.5 rounded-xl glass-panel hover:border-[var(--primary-accent)] transition-all group"
            >
              <div className="w-7 h-7 rounded-md border border-[var(--primary-accent)]/60 bg-[var(--canvas-surface)]/15 flex items-center justify-center shadow-xs">
                <CrossedSwords className="w-4 h-4 text-[var(--primary-accent)]" />
              </div>
              <div>
                <span className="text-xs sm:text-sm font-extrabold tracking-wider">
                  SSB<span className="text-[var(--gold-accent)] font-semibold">ASTRA</span>
                </span>
                <span className="text-[8px] sm:text-[9px] block text-[var(--fg-muted)] leading-none uppercase">
                  CANDIDATE PORTAL
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Sliding Tab Selector (Always Present on All 3 Pages) */}
          <nav
            aria-label="Portal sections"
            className="pointer-events-auto hidden md:flex justify-self-center items-center gap-1 p-1 rounded-xl glass-panel text-xs"
          >
            {PORTAL_TABS.map((t) => {
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => navigateTab(t.id)}
                  className={`relative z-10 px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "font-bold text-[var(--primary-accent)]"
                      : "font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portal-top-tab-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[var(--primary-accent)]/15 border border-[var(--primary-accent)]/35 -z-10"
                    />
                  )}
                  <span>{t.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Theme Toggle & Account Pill */}
          <div className="pointer-events-auto justify-self-end flex items-center gap-2.5 sm:gap-3">
            <ThemeToggle compact />

            <div className="relative" ref={menuRef}>
              {completionPct < 100 ? (
                <div className="flex items-center gap-2 sm:gap-2.5 glass-panel rounded-lg py-1 px-2.5">
                  <button
                    type="button"
                    onClick={() => navigateTab("profile")}
                    className="text-[10px] font-bold px-2 py-1 rounded bg-[var(--primary-accent)] text-white hover:bg-[var(--primary-hover)] transition-all whitespace-nowrap active:scale-95 shadow-sm cursor-pointer"
                    title="Complete your Personal Information Questionnaire"
                  >
                    Complete PIQ
                  </button>

                  <div className="hidden sm:block text-right">
                    <span className="text-xs font-bold text-[var(--fg-primary)] block truncate max-w-[100px]">
                      {displayName.split(" ")[0]}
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
                    {displayName.charAt(0).toUpperCase() || "A"}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="w-8 h-8 rounded-full border border-[var(--primary-accent)]/60 bg-[var(--primary-accent)]/15 backdrop-blur-[2px] text-[var(--primary-accent)] hover:border-[var(--primary-accent)] flex items-center justify-center font-bold text-xs shrink-0 transition-transform active:scale-95 shadow-sm cursor-pointer"
                  title="Account menu"
                >
                  {displayName.charAt(0).toUpperCase() || "A"}
                </button>
              )}

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl glass-modal shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-100 font-mono">
                  <div className="p-2 border-b border-[var(--canvas-border)] mb-1">
                    <div className="text-xs font-bold text-[var(--fg-primary)] truncate">
                      {displayName}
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

                  <button
                    type="button"
                    onClick={() => navigateTab("screening")}
                    className="w-full text-left flex items-center gap-2 px-2.5 py-2 text-xs rounded-lg hover:bg-[var(--canvas-surface-subtle)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] transition-colors md:hidden cursor-pointer"
                  >
                    <Terminal className="w-3.5 h-3.5 text-[var(--primary-accent)]" />
                    <span>Screening Hub</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTab("profile")}
                    className="w-full text-left flex items-center gap-2 px-2.5 py-2 text-xs rounded-lg hover:bg-[var(--canvas-surface-subtle)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[var(--gold-accent)]" />
                    <span>View / Re-Scan PIQ Dossier</span>
                  </button>

                  <button
                    type="button"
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

        {/* Mobile Persistent Tab Selector Row (Stays visible across all 3 pages) */}
        <nav
          aria-label="Mobile portal sections"
          className="md:hidden pointer-events-auto max-w-md mx-auto mt-2.5 grid grid-cols-3 gap-1 p-1 rounded-xl glass-panel text-[11px]"
        >
          {PORTAL_TABS.map((t) => {
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => navigateTab(t.id)}
                className={`relative z-10 py-1.5 px-2 rounded-lg text-center transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "font-bold text-[var(--primary-accent)]"
                    : "font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portal-mobile-tab-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-[var(--primary-accent)]/15 border border-[var(--primary-accent)]/35 -z-10"
                  />
                )}
                <span>{t.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Directional Horizontal Page Slide Container */}
      <div className="relative w-full overflow-x-clip flex-1 flex flex-col">
        <AnimatePresence mode="popLayout" initial={false} custom={pageDirection}>
          <motion.div
            key={activeTab}
            custom={pageDirection}
            variants={portalPageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 320, damping: 32, mass: 0.85 }}
            className="w-full flex-1 flex flex-col"
          >
            {activeTab === "dashboard" && (
              <DashboardTab
                profile={profile}
                assessment={assessment}
                piqData={piqData}
                completionPct={completionPct}
                greeting={greeting}
                onNavigateTab={navigateTab}
              />
            )}

            {activeTab === "screening" && <ScreeningHubTab />}

            {activeTab === "profile" && (
              <ProfileTab
                userId={userId}
                formData={piqData}
                setFormData={setPiqData}
                assessment={assessment}
                setAssessment={setAssessment}
                completionPct={completionPct}
                setCompletionPct={setCompletionPct}
                hasUploadedData={hasUploadedData}
                setHasUploadedData={setHasUploadedData}
                onNavigateTab={navigateTab}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
