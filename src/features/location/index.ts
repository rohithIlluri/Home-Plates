import { doc, updateDoc } from "firebase/firestore";
import { getDb } from "@/lib/firebase";
import ngeohash from "ngeohash";

export type SavedLocation = {
  zipCode?: string;
  city?: string;
  geohash?: string;
};

export async function saveUserLocation(uid: string, loc: SavedLocation) {
  const db = getDb();
  const ref = doc(db, "users", uid);
  await updateDoc(ref, {
    location: {
      zipCode: loc.zipCode ?? null,
      city: loc.city ?? null,
      geohash: loc.geohash ?? null,
    },
  });
}

export function geohashFromCoords(lat: number, lng: number, precision = 6) {
  return ngeohash.encode(lat, lng, precision);
}


