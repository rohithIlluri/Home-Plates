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
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as ListingItem));
}

export async function getListingById(id: string): Promise<ListingItem | null> {
  const db = getDb();
  const ref = doc(db, "listings", id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...(snap.data() as object) } as ListingItem;
}

export async function markListingSold(id: string) {
  const db = getDb();
  const ref = doc(db, "listings", id);
  await updateDoc(ref, { status: "sold", updatedAt: serverTimestamp() });
}


