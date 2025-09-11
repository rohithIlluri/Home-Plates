"use client";

import { FormEvent, useEffect, useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { getAuthClient } from "@/lib/firebase";
import { useAuth } from "@/hooks/useAuth";
import { useRouter, useSearchParams } from "next/navigation";

export default function SignupPage() {
  const { signInWithGoogle, user, loading } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<"signup" | "login">("signup");

  useEffect(() => {
    if (user && !loading) {
      const next = params.get("next") || "/dashboard";
      router.replace(next);
    }
  }, [user, loading, params, router]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      if (mode === "signup") {
        await createUserWithEmailAndPassword(getAuthClient(), email, password);
      } else {
        await signInWithEmailAndPassword(getAuthClient(), email, password);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Auth failed";
      setError(message);
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">{mode === "signup" ? "Create your account" : "Welcome back"}</h1>
      <p className="text-sm text-black/60 dark:text-white/60">{mode === "signup" ? "Sign up to continue" : "Sign in to continue"}</p>
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          type="email"
          placeholder="Email"
          className="w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex gap-2">
          <button type="submit" className="rounded-lg px-3 py-2 text-sm bg-[var(--accent)] text-[var(--accent-foreground)] hover:bg-[var(--accent-600)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors">
            {mode === "signup" ? "Sign up" : "Sign in"}
          </button>
          <button type="button" onClick={signInWithGoogle} className="rounded-lg border border-black/10 bg-white/50 dark:bg-white/10 px-3 py-2 text-sm hover:border-[var(--accent)]/40 hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors">
            Google
          </button>
        </div>
      </form>
      <button onClick={() => setMode(mode === "signup" ? "login" : "signup")} className="text-xs underline text-[var(--accent)] hover:opacity-90">
        {mode === "signup" ? "Already have an account? Log in" : "Need an account? Sign up"}
      </button>
    </div>
  );
}


