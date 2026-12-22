"use client";

import { FormEvent, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { createListing } from "@/features/listings";
import ImageUploader from "@/components/ImageUploader";
import { useRouter } from "next/navigation";
import AuthGate from "@/components/AuthGate";
import { Select } from "@/components/ui";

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
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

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
      <h1 className="text-lg font-semibold">Create Listing</h1>
      <div className="flex items-center gap-2 text-[11px]">
        <StepDot active={step >= 1}>Basics</StepDot>
        <StepDot active={step >= 2}>Details</StepDot>
        <StepDot active={step >= 3}>Photos</StepDot>
        <StepDot active={step >= 4}>Review</StepDot>
      </div>

      {step === 1 && (
        <section className="space-y-3">
          <div>
            <label className="block text-xs font-medium mb-1">Dish name</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Chicken Biryani" className="w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]" required />
          </div>
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-xs font-medium mb-1">Price (USD)</label>
              <input type="number" min={0} step="0.01" value={price} onChange={(e) => setPrice(Number(e.target.value))} placeholder="e.g., 12.50" className="w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]" />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-medium mb-1">Quantity</label>
              <input type="number" min={1} step={1} value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} placeholder="Servings available" className="w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Cuisine</label>
            <Select value={category} onChange={(e: any) => setCategory(e.target.value)}>
              <option value="meal">Meal</option>
              <option value="dessert">Dessert</option>
              <option value="snack">Snack</option>
              <option value="baked">Baked</option>
              <option value="vegan">Vegan</option>
            </Select>
          </div>
          <div className="flex justify-end">
            <button type="button" onClick={() => setStep(2)} className="rounded-lg px-3 py-2 text-sm bg-[var(--accent)] text-[var(--accent-foreground)]">Next</button>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="space-y-3">
          <div>
            <label className="block text-xs font-medium mb-1">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Ingredients, portion size, allergens, spice level, reheating" className="w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]" rows={5} />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Pickup details</label>
            <textarea value={pickupDetails} onChange={(e) => setPickupDetails(e.target.value)} placeholder="When and where to pick up (be general)" className="w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]" rows={3} />
          </div>
          <div className="flex justify-between">
            <button type="button" onClick={() => setStep(1)} className="rounded-lg border border-black/10 bg-white/50 dark:bg-white/10 px-3 py-2 text-sm">Back</button>
            <button type="button" onClick={() => setStep(3)} className="rounded-lg px-3 py-2 text-sm bg-[var(--accent)] text-[var(--accent-foreground)]">Next</button>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="space-y-3">
          <div>
            <label className="block text-xs font-medium mb-1">Photos</label>
            <ImageUploader onFilesChange={setFiles} />
            <p className="mt-1 text-[11px] text-black/60 dark:text-white/60">Upload 1–3 clear photos. Natural light works best.</p>
          </div>
          <div className="flex justify-between">
            <button type="button" onClick={() => setStep(2)} className="rounded-lg border border-black/10 bg-white/50 dark:bg-white/10 px-3 py-2 text-sm">Back</button>
            <button type="button" onClick={() => setStep(4)} className="rounded-lg px-3 py-2 text-sm bg-[var(--accent)] text-[var(--accent-foreground)]">Next</button>
          </div>
        </section>
      )}

      {step === 4 && (
        <form onSubmit={onSubmit} className="space-y-3">
          <div className="rounded-2xl border border-black/10 bg-white/50 dark:bg-white/5 p-3">
            <div className="text-sm font-semibold mb-2">Review</div>
            <ul className="text-sm space-y-1">
              <li><span className="text-black/60 dark:text-white/60">Dish:</span> {title}</li>
              <li><span className="text-black/60 dark:text-white/60">Price:</span> ${price.toFixed(2)}</li>
              <li><span className="text-black/60 dark:text-white/60">Quantity:</span> {quantity}</li>
              <li><span className="text-black/60 dark:text-white/60">Cuisine:</span> {category}</li>
              <li><span className="text-black/60 dark:text-white/60">Pickup:</span> {pickupDetails || "N/A"}</li>
            </ul>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          {createdId && <p className="text-sm text-green-700">Created: {createdId}</p>}
          <div className="flex justify-between gap-2">
            <button type="button" onClick={() => setStep(3)} className="rounded-lg border border-black/10 bg-white/50 dark:bg-white/10 px-3 py-2 text-sm">Back</button>
            <button disabled={saving} type="submit" className="rounded-lg px-3 py-2 text-sm bg-[var(--accent)] text-[var(--accent-foreground)] hover:bg-[var(--accent-600)] disabled:opacity-50 transition-colors">Create Listing</button>
          </div>
        </form>
      )}
    </div>
    </AuthGate>
  );
}

function StepDot({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <div className={`inline-flex items-center gap-2 px-2 py-1 rounded-full border text-[11px] ${
      active ? "border-[var(--accent)]/40 text-[var(--accent)] bg-white/60 dark:bg-white/10" : "border-black/10 text-black/70 dark:text-white/70"
    }`}>
      <span className={`h-2 w-2 rounded-full ${active ? "bg-[var(--accent)]" : "bg-black/20 dark:bg-white/20"}`} />
      {children}
    </div>
  );
}


