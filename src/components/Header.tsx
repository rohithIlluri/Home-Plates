"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";


export default function Header() {
  const { user, signOutUser } = useAuth();
  return (
    <header className="w-full p-4 sticky top-0 z-30">
      <div className="max-w-5xl mx-auto flex items-center justify-between rounded-xl border border-black/10 bg-white/50 dark:bg-white/5 backdrop-blur-md shadow-sm">
        <Link href="/dashboard" className="text-base font-semibold px-4 py-2 text-[var(--accent)] hover:opacity-90 transition-colors">PlateShare</Link>
        <div className="px-4 py-2 flex items-center gap-2">
          {!user && (
            <>
              <Link href="/signup" className="text-sm rounded-lg px-3 py-1 bg-[var(--accent)] text-[var(--accent-foreground)] hover:bg-[var(--accent-600)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-0 transition-colors">Sign up</Link>
              <Link href="/login" className="text-sm rounded-lg border border-black/10 bg-white/40 dark:bg-white/10 px-3 py-1 hover:border-[var(--accent)]/40 hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-0 transition-colors">Log in</Link>
            </>
          )}
          {user ? (
            <button onClick={signOutUser} className="text-sm rounded-lg border border-black/10 bg-white/40 dark:bg-white/10 px-3 py-1 hover:border-[var(--accent)]/40 hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-0 transition-colors">
              Sign out
            </button>
          ) : (
            null
          )}
        </div>
      </div>
    </header>
  );
}


