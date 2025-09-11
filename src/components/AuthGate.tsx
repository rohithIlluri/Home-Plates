"use client";

import { PropsWithChildren } from "react";
import { useAuth } from "@/hooks/useAuth";
import { usePathname, useRouter } from "next/navigation";

export default function AuthGate({ children }: PropsWithChildren) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  if (loading) return <p className="text-sm">Loading…</p>;
  if (!user) {
    const next = encodeURIComponent(pathname || "/");
    router.push(`/login?next=${next}`);
    return null;
  }
  return <>{children}</>;
}


