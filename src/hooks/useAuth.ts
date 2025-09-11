import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut, User } from "firebase/auth";
import { getAuthClient, getGoogleProvider } from "../lib/firebase";
import { bootstrapUser } from "@/features/auth";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = getAuthClient();
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setLoading(false);
      if (u) {
        try {
          await bootstrapUser(u.uid, {
            displayName: u.displayName,
            email: u.email,
            photoURL: u.photoURL,
          });
        } catch (err) {
          if (process.env.NODE_ENV !== "production") {
            // eslint-disable-next-line no-console
            console.warn("bootstrapUser failed:", err);
          }
        }
      }
    });
    return () => unsub();
  }, []);

  const signInWithGoogle = async () => {
    const auth = getAuthClient();
    await signInWithPopup(auth, getGoogleProvider());
  };

  const signOutUser = async () => {
    const auth = getAuthClient();
    await signOut(auth);
  };

  return { user, loading, signInWithGoogle, signOutUser } as const;
}


