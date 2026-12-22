"use client";

import { useEffect, useState } from "react";
import { getListingById, markListingSold, type ListingItem } from "@/features/listings";
import { useParams, useRouter } from "next/navigation";
import Avatar from "@/components/ui/Avatar";
import Link from "next/link";

export default function ListingDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params?.id;
  const [item, setItem] = useState<ListingItem | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      const data = await getListingById(String(id));
      setItem(data);
    })();
  }, [id]);

  const onMarkSold = async () => {
    if (!id) return;
    try {
      await markListingSold(String(id));
      router.back();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to mark as sold";
      setError(message);
    }
  };

  if (!item) return <p className="text-sm">Loading…</p>;

  return (
    <div className="space-y-4 pb-20">
      {item.imageUrls?.length ? (
        <div className="relative">
          <img src={item.imageUrls[0]} alt={item.title} className="h-64 w-full object-cover rounded-2xl border border-black/10" />
          {item.imageUrls.length > 1 && (
            <div className="mt-2 grid grid-cols-4 gap-2">
              {item.imageUrls.slice(1, 5).map((src: string, i: number) => (
                <img key={i} src={src} alt={`image ${i + 2}`} className="h-20 w-full object-cover rounded-lg border border-black/10" />
              ))}
            </div>
          )}
        </div>
      ) : null}

      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">{item.title}</h1>
          <p className="text-sm text-black/60 dark:text-white/60">{item.category}</p>
        </div>
        <div className="text-lg font-semibold">${item.price}</div>
      </div>

      <div className="flex items-center gap-2">
        <Link href={`/producers/${item.producerId}`} className="shrink-0">
          <Avatar src={item.producerPhotoURL} name={item.producerName} size={28} />
        </Link>
        <div>
          <div className="text-sm font-medium flex items-center gap-2">
            <Link href={`/producers/${item.producerId}`} className="hover:underline">{item.producerName}</Link>
            {typeof (item as any)?.averageRating === "number" && (
              <span className="inline-flex items-center gap-1 text-[11px] text-black/70 dark:text-white/70">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 4 4 6.5 4c1.74 0 3.41 1.01 4.22 2.59C11.09 5.01 12.76 4 14.5 4 17 4 19 6 19 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                {(item as any).averageRating.toFixed(1)}
                {typeof (item as any)?.totalReviews === "number" && (item as any).totalReviews > 0 && (
                  <span className="text-black/50 dark:text-white/50">({(item as any).totalReviews})</span>
                )}
              </span>
            )}
          </div>
          <div className="text-[11px] text-black/60 dark:text-white/60">Pickup: {item.pickupDetails}</div>
        </div>
      </div>

      <p className="text-sm text-black/80 dark:text-white/80 leading-6">{item.description}</p>

      {error && <p className="text-sm text-red-600">{error}</p>}
      <button onClick={onMarkSold} className="rounded-lg border border-black/10 bg-white/50 dark:bg-white/10 px-3 py-2 text-sm">Mark as sold</button>

      <div className="fixed inset-x-0 bottom-0 z-20">
        <div className="mx-auto max-w-5xl p-3">
          <div className="rounded-2xl border border-black/10 bg-gradient-to-r from-emerald-50 to-amber-50 dark:from-white/10 dark:to-white/10 backdrop-blur-md p-2 flex items-center justify-between">
            <div className="text-sm font-semibold">${item.price}</div>
            <button
              onClick={() => {
                try {
                  const u = (window as any)?.firebaseAuthUser;
                  if (!u) {
                    const next = encodeURIComponent(window.location.pathname);
                    window.location.href = `/login?next=${next}`;
                    return;
                  }
                } catch {}
                alert("Order flow (placeholder)");
              }}
              className="rounded-lg px-3 py-2 text-sm bg-[var(--accent)] text-[var(--accent-foreground)] hover:bg-[var(--accent-600)]"
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


