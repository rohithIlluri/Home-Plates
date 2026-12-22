import { addDoc, collection, doc, getDoc, getDocs, limit, orderBy, query, serverTimestamp, updateDoc, where, type QueryConstraint } from "firebase/firestore";
import { getDb } from "@/lib/firebase";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { getStorageClient } from "@/lib/firebase";

export type NewListingInput = {
  producerId: string;
  producerName: string;
  producerPhotoURL?: string;
  title: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  pickupDetails: string;
  imageFiles?: File[];
  location?: { zipCode?: string; geohash?: string };
};

export type ListingItem = {
  id: string;
  producerId: string;
  producerName: string;
  producerPhotoURL?: string;
  title: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  imageUrls: string[];
  pickupDetails: string;
  status: "active" | "sold" | "deleted";
  location?: { zipCode?: string; geohash?: string } | null;
  createdAt?: unknown;
  updatedAt?: unknown;
};

export async function uploadListingImages(producerId: string, files: File[]): Promise<string[]> {
  const storage = getStorageClient();
  const urls: string[] = [];
  for (const file of files) {
    const key = `listings/${producerId}/${Date.now()}-${file.name}`;
    const r = ref(storage, key);
    await uploadBytes(r, file);
    const url = await getDownloadURL(r);
    urls.push(url);
  }
  return urls;
}

export async function createListing(input: NewListingInput) {
  const db = getDb();
  const images = input.imageFiles?.length ? await uploadListingImages(input.producerId, input.imageFiles) : [];
  const data = {
    producerId: input.producerId,
    producerName: input.producerName,
    producerPhotoURL: input.producerPhotoURL ?? "",
    title: input.title,
    description: input.description,
    price: input.price,
    quantity: input.quantity,
    category: input.category,
    imageUrls: images,
    pickupDetails: input.pickupDetails,
    status: "active" as const,
    location: input.location ?? null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  const col = collection(db, "listings");
  const docRef = await addDoc(col, data);
  return docRef.id;
}

export async function getActiveListings({ max = 20, category, maxPrice }: { max?: number; category?: string; maxPrice?: number }): Promise<ListingItem[]> {
  const db = getDb();
  const col = collection(db, "listings");
  const constraints: QueryConstraint[] = [where("status", "==", "active")];
  if (category) constraints.push(where("category", "==", category));
  if (typeof maxPrice === "number") constraints.push(where("price", "<=", maxPrice));
  constraints.push(orderBy("createdAt", "desc"), limit(max));
  const q = query(col, ...constraints);
  const snap = await getDocs(q);
  const items = snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as ListingItem));
  // Join producer ratings
  const producerIds = Array.from(new Set(items.map((i) => i.producerId).filter(Boolean)));
  const ratingsMap = await fetchProducerRatings(producerIds);
  return items.map((it) => ({
    ...it,
    ...(ratingsMap[it.producerId] || {}),
  }) as ListingItem & { averageRating?: number; totalReviews?: number });
}

export async function getActiveListingsByProducer({ producerId, max = 24 }: { producerId: string; max?: number }): Promise<(ListingItem & { averageRating?: number; totalReviews?: number })[]> {
  const db = getDb();
  const col = collection(db, "listings");
  const constraints: QueryConstraint[] = [
    where("status", "==", "active"),
    where("producerId", "==", producerId),
    orderBy("createdAt", "desc"),
    limit(max),
  ];
  const q = query(col, ...constraints);
  const snap = await getDocs(q);
  const items = snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as ListingItem));
  const ratingsMap = await fetchProducerRatings([producerId]);
  return items.map((it) => ({ ...it, ...(ratingsMap[it.producerId] || {}) }));
}

export async function getListingById(id: string): Promise<ListingItem | null> {
  const db = getDb();
  const ref = doc(db, "listings", id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  const base = { id: snap.id, ...(snap.data() as object) } as ListingItem;
  // Join producer ratings
  const ratingsMap = await fetchProducerRatings([base.producerId]);
  return { ...base, ...(ratingsMap[base.producerId] || {}) } as ListingItem & { averageRating?: number; totalReviews?: number };
}

export async function markListingSold(id: string) {
  const db = getDb();
  const ref = doc(db, "listings", id);
  await updateDoc(ref, { status: "sold", updatedAt: serverTimestamp() });
}

async function fetchProducerRatings(producerIds: string[]): Promise<Record<string, { averageRating?: number; totalReviews?: number }>> {
  const db = getDb();
  const entries = await Promise.all(
    producerIds.map(async (pid) => {
      try {
        const uref = doc(db, "users", pid);
        const usnap = await getDoc(uref);
        if (!usnap.exists()) return [pid, {}] as const;
        const data = usnap.data() as any;
        const prof = data?.producerProfile || {};
        const avg = typeof prof.averageRating === "number" ? prof.averageRating : undefined;
        const total = typeof prof.totalReviews === "number" ? prof.totalReviews : undefined;
        return [pid, { averageRating: avg, totalReviews: total }] as const;
      } catch {
        return [pid, {}] as const;
      }
    })
  );
  return Object.fromEntries(entries);
}


