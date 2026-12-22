"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getActiveListingsByProducer, type ListingItem } from "@/features/listings";
import { EmptyState, Skeleton } from "@/components/ui";
import Avatar from "@/components/ui/Avatar";
import ListingCard from "@/components/ListingCard";
import { doc, getDoc } from "firebase/firestore";
import { getDb } from "@/lib/firebase";

type Producer = {
  uid: string;
  displayName: string;
  photoURL?: string;
  producerProfile?: { bio?: string; averageRating?: number; totalReviews?: number };
};

export default function ProducerProfilePage() {
  const params = useParams<{ id: string }>();
  const producerId = params?.id;
  const [loading, setLoading] = useState(true);
  const [producer, setProducer] = useState<Producer | null>(null);
  const [items, setItems] = useState<(ListingItem & { averageRating?: number; totalReviews?: number })[]>([]);

  useEffect(() => {
    let active = true;
    async function loadAll() {
      if (!producerId) return;
      setLoading(true);
      try {
        const db = getDb();
        const uref = doc(db, "users", String(producerId));
        const usnap = await getDoc(uref);
        const pdata = (usnap.exists() ? (usnap.data() as any) : null) as Producer | null;
        const listings = await getActiveListingsByProducer({ producerId: String(producerId) });
        if (!active) return;
        setProducer(pdata);
        setItems(listings);
      } finally {
        if (active) setLoading(false);
      }
    }
    loadAll();
    return () => {
      active = false;
    };
  }, [producerId]);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Skeleton className="h-14 w-14 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-3 w-64" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-black/10 bg-gradient-to-br from-white/60 to-white/40 dark:from-white/10 dark:to-white/5 backdrop-blur-md p-3">
              <Skeleton className="h-56 w-full rounded-xl" />
              <div className="mt-2 space-y-2">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3 w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar src={producer?.photoURL} name={producer?.displayName} size={56} />
          <div className="min-w-0">
            <div className="text-lg font-semibold truncate">{producer?.displayName || "Chef"}</div>
            <div className="text-sm text-black/70 dark:text-white/70 flex items-center gap-2">
              {typeof producer?.producerProfile?.averageRating === "number" ? (
                <span className="inline-flex items-center gap-1">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 4 4 6.5 4c1.74 0 3.41 1.01 4.22 2.59C11.09 5.01 12.76 4 14.5 4 17 4 19 6 19 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                  {producer.producerProfile.averageRating.toFixed(1)}
                  {typeof producer.producerProfile.totalReviews === "number" && producer.producerProfile.totalReviews > 0 && (
                    <span className="text-black/50 dark:text-white/50">({producer.producerProfile.totalReviews})</span>
                  )}
                </span>
              ) : (
                <span>New</span>
              )}
            </div>
          </div>
        </div>
        {/* Placeholder for future follow/chat button */}
      </div>

      {producer?.producerProfile?.bio && (
        <div className="text-sm text-black/80 dark:text-white/80 leading-6">{producer.producerProfile.bio}</div>
      )}

      <div className="mt-2">
        <div className="text-sm font-semibold mb-2">Active Listings</div>
        {!items.length ? (
          <EmptyState title="No listings" description="This chef has no active listings right now." action={undefined} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {items.map((it) => (
              <ListingCard key={it.id} item={it} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


