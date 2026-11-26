"use client";

import React from "react";
import { usePathname } from "next/navigation";
import AuthGuard from "@/components/AuthGuard";

export default function ScreeningLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Phone camera QR capture bridge only pushes an upload for an active QR session
  if (pathname?.startsWith("/screening/ppdt/mobile-upload")) {
    return <>{children}</>;
  }

  return <AuthGuard>{children}</AuthGuard>;
}
