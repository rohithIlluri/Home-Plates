"use client";

import { FormEvent, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { geohashFromCoords, saveUserLocation } from "@/features/location";

export default function LocationOnboardingPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [zip, setZip] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setError(null);
    try {
      await saveUserLocation(user.uid, { zipCode: zip });
      setSuccess(true);
      router.replace("/dashboard");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to save location";
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  const useCurrentLocation = () => {
    if (!user) return;
    setSaving(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        const gh = geohashFromCoords(pos.coords.latitude, pos.coords.longitude);
        await saveUserLocation(user.uid, { geohash: gh });
        setSuccess(true);
        router.replace("/dashboard");
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to save geolocation";
        setError(message);
      } finally {
        setSaving(false);
      }
    }, (err) => {
      setSaving(false);
      setError(err.message || "Geolocation permission denied");
    });
  };

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Set your location</h1>
      <p className="text-sm text-black/60 dark:text-white/60">Enter your zip code or use your current location.</p>

      <form onSubmit={onSubmit} className="space-y-3">
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          placeholder="Zip code"
          className="w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]"
          value={zip}
          onChange={(e) => setZip(e.target.value)}
        />
        <div className="flex gap-2">
          <button disabled={saving} type="submit" className="rounded-lg px-3 py-2 text-sm bg-[var(--accent)] text-[var(--accent-foreground)] hover:bg-[var(--accent-600)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:opacity-50 transition-colors">
            Save zip
          </button>
          <button disabled={saving} type="button" onClick={useCurrentLocation} className="rounded-lg border border-black/10 bg-white/50 dark:bg-white/10 px-3 py-2 text-sm hover:border-[var(--accent)]/40 hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:opacity-50 transition-colors">
            Use my location
          </button>
        </div>
      </form>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {success && <p className="text-sm text-green-700">Saved!</p>}
    </div>
  );
}


