import Link from "next/link";
import { type ListingItem } from "@/features/listings";

export default function ListingCard({ item }: { item: ListingItem }) {
  const img = item.imageUrls?.[0];
  return (
    <Link href={`/listings/${item.id}`} className="block rounded-xl border border-black/10 bg-white/50 dark:bg-white/10 backdrop-blur-md p-3 hover:border-[var(--accent)]/40 transition-colors">
      {img && (
        // Using img for simplicity; Next Image can be added after domain config
        <img src={img} alt={item.title} className="h-40 w-full object-cover rounded-lg border border-black/10" />
      )}
      <div className="mt-2 flex items-center justify-between">
        <span className="font-medium">{item.title}</span>
        <span className="text-sm text-[var(--accent)] font-medium">${item.price}</span>
      </div>
      <p className="text-xs mt-1 text-black/70 dark:text-white/70 line-clamp-2">{item.description}</p>
    </Link>
  );
}


