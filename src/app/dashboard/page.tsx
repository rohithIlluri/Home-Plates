"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { EmptyState, Skeleton } from "@/components/ui";
import ListingCard from "@/components/ListingCard";
import { getActiveListings, type ListingItem } from "@/features/listings";
import SidebarFilters from "@/components/SidebarFilters";
import ngeohash from "ngeohash";

export default function DashboardPage() {
  const params = useSearchParams();
  const [loadingListings, setLoadingListings] = useState(false);
  const [listings, setListings] = useState<ListingItem[]>([]);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);

  const category = params.get("category") || undefined;
  const maxPrice = params.get("maxPrice") ? Number(params.get("maxPrice")) : undefined;
  const search = params.get("q") || "";
  const sort = params.get("sort") || "recommended";
  const radius = params.get("radius") ? Number(params.get("radius")) : undefined;

  // Load listings when filters change
  useEffect(() => {
    let active = true;
    async function loadFeed() {
      setLoadingListings(true);
      try {
        const data = await getActiveListings({
          max: 24,
          category,
          maxPrice,
        });
        if (!active) return;
        setListings(data);
      } finally {
        if (active) setLoadingListings(false);
      }
    }
    loadFeed();
    return () => {
      active = false;
    };
  }, [category, maxPrice]);

  useEffect(() => {
    const needsLocation = sort === "nearest" || (typeof radius === "number" && radius > 0);
    if (!needsLocation) {
      setUserCoords(null);
      return;
    }
    let cancelled = false;
    if (navigator?.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (cancelled) return;
          setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        () => {
          if (cancelled) return;
          setUserCoords(null);
        },
        { enableHighAccuracy: false, maximumAge: 60_000, timeout: 5_000 }
      );
    }
    return () => {
      cancelled = true;
    };
  }, [sort, radius]);

  return (
    <div className="space-y-3">
      {loadingListings ? (
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-3">
          <div className="hidden lg:block"><Skeleton className="h-60 w-full rounded-xl" /></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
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
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-3">
          <SidebarFilters />
          <FeedGrid items={applyClientSortAndLocation(applyClientSearch(listings, search), { sort, radius, userCoords })} />
        </div>
      )}
    </div>
  );
}


function applyClientSearch(items: ListingItem[], search: string): ListingItem[] {
  const q = search.trim().toLowerCase();
  if (!q) return items;
  return items.filter((it) =>
    [it.title, it.description, it.producerName]
      .filter(Boolean)
      .some((t) => String(t).toLowerCase().includes(q))
  );
}

function applyClientSortAndLocation(
  items: ListingItem[],
  opts: { sort: string; radius?: number; userCoords: { lat: number; lng: number } | null }
): ListingItem[] {
  const { sort, radius, userCoords } = opts;
  let result = items.slice();

  if (userCoords) {
    result = result
      .map((it) => {
        const gh = it.location?.geohash;
        const coords = gh ? safeDecodeGeohash(gh) : null;
        const distanceMiles = coords ? haversineMiles(userCoords.lat, userCoords.lng, coords.lat, coords.lng) : Number.POSITIVE_INFINITY;
        return { it, distanceMiles } as const;
      })
      .filter((row) => {
        if (typeof radius === "number" && radius > 0) {
          return row.distanceMiles <= radius;
        }
        return true;
      })
      .sort((a, b) => {
        if (sort === "nearest") return a.distanceMiles - b.distanceMiles;
        return 0;
      })
      .map((row) => row.it);
  }

  if (sort === "price_asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === "price_desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (sort === "top") {
    result.sort((a, b) => ((b as any)?.averageRating || 0) - ((a as any)?.averageRating || 0));
  }
  return result;
}

function safeDecodeGeohash(gh: string): { lat: number; lng: number } | null {
  try {
    const { latitude, longitude } = ngeohash.decode(gh);
    return { lat: latitude, lng: longitude };
  } catch {
    return null;
  }
}

function haversineMiles(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 3958.8; // Earth radius in miles
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function FeedGrid({ items }: { items: ListingItem[] }) {
  if (!items.length) {
    return (
      <EmptyState
        title="No listings found"
        description="Try adjusting your filters or search."
        action={undefined}
      />
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {items.map((item) => (
        <ListingCard key={item.id} item={item} />
      ))}
    </div>
  );
}

// (All marketing/hero content intentionally removed per design simplification.)


