"use client";

import { useEffect, useState } from "react";
import { getListingById, markListingSold, type ListingItem } from "@/features/listings";
import { useParams, useRouter } from "next/navigation";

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
    <div className="space-y-3">
      {item.imageUrls?.length ? (
        <div className="grid grid-cols-3 gap-2">
          {item.imageUrls.map((src: string, i: number) => (
            <img key={i} src={src} alt="image" className="h-32 w-full object-cover rounded-lg border border-black/10" />
          ))}
        </div>
      ) : null}
      <h1 className="text-lg font-semibold">{item.title}</h1>
      <p className="text-sm">${item.price} • {item.category}</p>
      <p className="text-sm text-black/70 dark:text-white/70">{item.description}</p>
      <p className="text-sm">Pickup: {item.pickupDetails}</p>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button onClick={onMarkSold} className="rounded-lg border border-black/10 bg-white/50 dark:bg-white/10 px-3 py-2 text-sm">Mark as sold</button>
    </div>
  );
}


