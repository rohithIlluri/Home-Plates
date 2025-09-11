"use client";

import AuthGate from "@/components/AuthGate";
import { useAuth } from "@/hooks/useAuth";
import { useEffect, useMemo, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { getDb } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { Button, Card, CardHeader, CardTitle, CardContent, EmptyState, Spinner, Divider } from "@/components/ui";

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [profileLoading, setProfileLoading] = useState(true);
  const [hasLocation, setHasLocation] = useState<boolean | null>(null);
  const [displayName, setDisplayName] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!user) return;
      try {
        const db = getDb();
        const snap = await getDoc(doc(db, "users", user.uid));
        if (!active) return;
        const data = snap.data() as any | undefined;
        const loc = data?.location;
        setDisplayName(data?.displayName ?? user.displayName ?? null);
        setHasLocation(Boolean(loc?.zipCode || loc?.geohash || loc?.city));
      } catch {
        setHasLocation(false);
      } finally {
        if (active) setProfileLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [user]);

  const greeting = useMemo(() => {
    const name = displayName?.trim();
    return name ? `Welcome, ${name.split(" ")[0]}!` : "Welcome!";
  }, [displayName]);

  return (
    <AuthGate>
      <div className="space-y-4">
        <h1 className="text-lg font-semibold">Dashboard</h1>
        {profileLoading ? (
          <div className="flex items-center gap-2 text-sm"><Spinner /> Loading your profile…</div>
        ) : hasLocation === false ? (
          <EmptyState
            title="Set your location"
            description="We use your city/zip to personalize nearby listings."
            action={{ label: "Add location", onClick: () => router.push("/onboarding/location") }}
          />
        ) : (
          <Card className="p-4">
            <CardHeader>
              <CardTitle>{greeting}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-black/70 dark:text-white/70">You're all set. What would you like to do?</p>
              <Divider className="my-3" />
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => router.push("/listings/new")}>Create a listing</Button>
                <Button variant="secondary" onClick={() => router.push("/dashboard")}>Browse feed (coming soon)</Button>
                <Button variant="secondary" onClick={() => router.push("/onboarding/location")}>Update location</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AuthGate>
  );
}


