"use client";

import { FormEvent, useEffect, useState } from "react";
import { getAuthClient } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useAuth } from "@/hooks/useAuth";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const { signInWithGoogle, loading, user } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const onSignIn = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await signInWithEmailAndPassword(getAuthClient(), email, password);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Sign in failed";
      setError(message);
    }
  };

  const goSignup = () => {
    const next = params.get("next");
    if (next) router.push(`/signup?next=${encodeURIComponent(next)}`);
    else router.push("/signup");
  };

  useEffect(() => {
    if (user && !loading) {
      const next = params.get("next") || "/dashboard";
      router.replace(next);
    }
  }, [user, loading, params, router]);

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Welcome</h1>
      <p className="text-sm text-black/60 dark:text-white/60">Sign in to continue</p>

      <form onSubmit={onSignIn} className="space-y-3">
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
            Sign in
          </button>
          <button type="button" onClick={goSignup} className="rounded-lg border border-black/10 bg-white/50 dark:bg-white/10 px-3 py-2 text-sm hover:border-[var(--accent)]/40 hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors">
            Create account
          </button>
          <button type="button" onClick={signInWithGoogle} className="rounded-lg border border-black/10 bg-white/50 dark:bg-white/10 px-3 py-2 text-sm hover:border-[var(--accent)]/40 hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors">
            Google
          </button>
        </div>
      </form>
    </div>
  );
}


