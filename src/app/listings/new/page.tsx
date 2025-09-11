"use client";

import { FormEvent, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { createListing } from "@/features/listings";
import ImageUploader from "@/components/ImageUploader";
import { useRouter } from "next/navigation";
import AuthGate from "@/components/AuthGate";

export default function NewListingPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [category, setCategory] = useState("meal");
  const [pickupDetails, setPickupDetails] = useState("");
  const [files, setFiles] = useState<FileList | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [createdId, setCreatedId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      if (!user) throw new Error("Not authenticated");
      const id = await createListing({
        producerId: user.uid,
        producerName: user.displayName || "",
        producerPhotoURL: user.photoURL || undefined,
        title,
        description,
        price: Number(price),
        quantity: Number(quantity),
        category,
        pickupDetails,
        imageFiles: files ? Array.from(files) : undefined,
      });
      setCreatedId(id);
      router.push(`/listings/${id}`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to create listing";
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AuthGate>
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">New Listing</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]" required />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" className="w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]" rows={4} />
        <div className="flex gap-2">
          <input type="number" min={0} step="0.01" value={price} onChange={(e) => setPrice(Number(e.target.value))} placeholder="Price" className="w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]" />
          <input type="number" min={1} step={1} value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} placeholder="Qty" className="w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]" />
        </div>
        <div className="flex gap-2">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]">
            <option value="meal">Meal</option>
            <option value="dessert">Dessert</option>
            <option value="snack">Snack</option>
          </select>
        </div>
        <textarea value={pickupDetails} onChange={(e) => setPickupDetails(e.target.value)} placeholder="Pickup details" className="w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]" rows={3} />
        <ImageUploader onFilesChange={setFiles} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        {createdId && <p className="text-sm text-green-700">Created: {createdId}</p>}
        <button disabled={saving} type="submit" className="rounded-lg px-3 py-2 text-sm bg-[var(--accent)] text-[var(--accent-foreground)] hover:bg-[var(--accent-600)] disabled:opacity-50 transition-colors">Create</button>
      </form>
    </div>
    </AuthGate>
  );
}


