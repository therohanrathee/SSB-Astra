"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { clearCandidateLocalState, syncActiveUserStorage } from "@/lib/authClient";
import CrossedSwords from "@/components/CrossedSwords";

interface AuthGuardProps {
  children: React.ReactNode;
}

/**
 * Protects authenticated candidate routes (/screening, /dashboard, /profile, etc.).
 * Immediately clears stale localStorage & redirects to /login?next=... when logged out.
 */
export default function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let active = true;

    async function verifySession() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!active) return;

        if (!user) {
          clearCandidateLocalState();
          const nextParam = pathname ? `?next=${encodeURIComponent(pathname)}` : "";
          router.replace(`/login${nextParam}`);
          return;
        }

        syncActiveUserStorage(user.id);
        setAuthorized(true);
      } catch {
        if (!active) return;
        clearCandidateLocalState();
        router.replace("/login");
      }
    }

    void verifySession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" || !session?.user) {
        clearCandidateLocalState();
        setAuthorized(false);
        const nextParam = pathname ? `?next=${encodeURIComponent(pathname)}` : "";
        router.replace(`/login${nextParam}`);
      } else if (session.user) {
        syncActiveUserStorage(session.user.id);
        setAuthorized(true);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [router, pathname]);

  if (!authorized) {
    return (
      <div className="min-h-screen bg-military-grid flex flex-col items-center justify-center font-mono text-xs text-[var(--fg-muted)] gap-3">
        <CrossedSwords className="w-8 h-8 text-[var(--primary-accent)] animate-pulse" />
        <span className="tracking-widest uppercase">VERIFYING CANDIDATE CLEARANCE...</span>
      </div>
    );
  }

  return <>{children}</>;
}
