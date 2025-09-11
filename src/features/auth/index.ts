import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { getDb } from "@/lib/firebase";

export async function bootstrapUser(uid: string, data: { displayName?: string | null; email?: string | null; photoURL?: string | null }) {
  const db = getDb();
  const ref = doc(db, "users", uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, {
      uid,
      displayName: data.displayName ?? "",
      email: data.email ?? "",
      photoURL: data.photoURL ?? "",
      createdAt: serverTimestamp(),
    });
  }
}


