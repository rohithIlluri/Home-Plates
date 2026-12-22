"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ListingItem } from "@/features/listings";
import Avatar from "@/components/ui/Avatar";

export default function ListingCard({ item }: { item: ListingItem }) {
  const router = useRouter();
  const img = item.imageUrls?.[0];
  const bannerClass = categoryToGradient(item.category);
  const rating = (item as any)?.averageRating as number | undefined;
  const reviews = (item as any)?.totalReviews as number | undefined;
  const locationText = item.location?.zipCode ? `ZIP ${item.location.zipCode}` : undefined;
  return (
    <Link href={`/listings/${item.id}`} className={`block rounded-2xl border border-black/10 ${bannerClass} overflow-hidden hover:border-[var(--accent)]/40 transition-colors`}>
      <div className="relative">
        {img && (
          <img src={img} alt={item.title} className="h-56 w-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
        <div className="absolute bottom-2 left-2 right-2 flex items-end justify-between">
          <div className="space-y-1">
            {item.category && (
              <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-white/20 text-white border border-white/30 backdrop-blur-sm">{item.category}</span>
            )}
            <div className="text-white font-semibold leading-5 drop-shadow-sm line-clamp-2">{item.title}</div>
          </div>
          <div className="text-white font-semibold bg-black/30 px-2 py-1 rounded-lg backdrop-blur-sm border border-white/20">${item.price}</div>
        </div>
      </div>
      <div className="p-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); router.push(`/producers/${item.producerId}`); }}
              className="shrink-0"
            >
              <Avatar src={item.producerPhotoURL} name={item.producerName} size={24} />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); router.push(`/producers/${item.producerId}`); }}
              className="text-xs text-black/90 dark:text-white/90 truncate hover:underline text-left"
            >
              By {item.producerName}
            </button>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-black/80 dark:text-white/80">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 4 4 6.5 4c1.74 0 3.41 1.01 4.22 2.59C11.09 5.01 12.76 4 14.5 4 17 4 19 6 19 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span className="tabular-nums">{typeof rating === "number" ? rating.toFixed(1) : "New"}</span>
            {typeof reviews === "number" && reviews > 0 ? (
              <span className="text-black/50 dark:text-white/50">({reviews})</span>
            ) : null}
          </div>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-black/60 dark:text-white/60">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
          </svg>
          <span className="truncate">{locationText || "Nearby"}</span>
        </div>
        <p className="text-xs text-black/70 dark:text-white/70 line-clamp-2">{item.description}</p>
      </div>
    </Link>
  );
}

function categoryToGradient(category?: string) {
  switch ((category || "").toLowerCase()) {
    case "dessert":
      return "bg-gradient-to-br from-rose-50 to-white/50 dark:from-white/10 dark:to-white/5";
    case "baked":
      return "bg-gradient-to-br from-amber-50 to-white/50 dark:from-white/10 dark:to-white/5";
    case "vegan":
      return "bg-gradient-to-br from-emerald-50 to-white/50 dark:from-white/10 dark:to-white/5";
    case "meals":
    case "meal":
      return "bg-gradient-to-br from-indigo-50 to-white/50 dark:from-white/10 dark:to-white/5";
    default:
      return "bg-white/50 dark:bg-white/10 backdrop-blur-md";
  }
}


