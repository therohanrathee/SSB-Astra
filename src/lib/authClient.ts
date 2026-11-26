"use client";

import { supabase } from "@/lib/supabaseClient";

const CANDIDATE_STORAGE_KEYS = [
  "ssb_active_user_id",
  "ssb_candidate_piq_data",
  "ssb_candidate_piq_assessment",
  "ssb_candidate_piq_uploaded",
  "ssb_last_activity",
  "ssb_csss_latest_result",
  "ssb_opam_latest_result",
  "ssb_astra_ppdt_cycle_v1",
] as const;

/**
 * Clears all candidate-specific cached data (preserving ssb-theme preference)
 * so logged-out sessions or account switches never leak stale data.
 */
export function clearCandidateLocalState(): void {
  if (typeof window === "undefined") return;
  try {
    for (const key of CANDIDATE_STORAGE_KEYS) {
      localStorage.removeItem(key);
    }
  } catch (e) {
    console.warn("[AuthClient] Failed clearing local candidate cache:", e);
  }
}

/**
 * Binds local candidate caches strictly to the currently authenticated user ID.
 * If another user was previously cached, wipes stale data immediately.
 */
export function syncActiveUserStorage(userId: string): void {
  if (typeof window === "undefined" || !userId) return;
  try {
    const existingOwner = localStorage.getItem("ssb_active_user_id");
    if (existingOwner && existingOwner !== userId) {
      clearCandidateLocalState();
    } else if (!existingOwner) {
      // No owner stamp existed (legacy cache before user scoping); wipe to avoid orphan leaks
      const hasLegacyPiq =
        localStorage.getItem("ssb_candidate_piq_data") ||
        localStorage.getItem("ssb_candidate_piq_assessment");
      if (hasLegacyPiq) {
        clearCandidateLocalState();
      }
    }
    localStorage.setItem("ssb_active_user_id", userId);
  } catch (e) {
    console.warn("[AuthClient] Failed syncing active user storage:", e);
  }
}

/**
 * Signs out from Supabase, purges candidate local caches, and navigates cleanly to /login.
 */
export async function signOutCandidate(
  navigate: (path: string) => void
): Promise<void> {
  clearCandidateLocalState();
  try {
    await supabase.auth.signOut();
  } catch (e) {
    console.warn("[AuthClient] signOut warning:", e);
  }
  navigate("/login");
}

/**
 * Validates internal relative redirect targets safely against open redirects.
 */
export function getSafeNextPath(rawNext: string | null, fallback: string = "/dashboard"): string {
  if (!rawNext) return fallback;
  if (rawNext.startsWith("/") && !rawNext.startsWith("//")) {
    return rawNext;
  }
  return fallback;
}
