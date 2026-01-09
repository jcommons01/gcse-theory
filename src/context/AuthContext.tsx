// (wherever your AuthContext currently lives)
// Example: src/context/AuthContext.tsx  (keep your path the same)

import { onAuthStateChanged, User } from "firebase/auth";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { doc, onSnapshot, setDoc } from "firebase/firestore";

type UserData = {
  isPro?: boolean;
  stripe?: {
    customerId?: string | null;
    subscriptionId?: string | null;
    status?: string | null;
    cancelAtPeriodEnd?: boolean;
    currentPeriodEnd?: number | null; // unix seconds
    subscriptionUpdatedAt?: string | null;
  };
};

type AuthContextType = {
  user: User | null;
  userData: UserData | null;
  loading: boolean;
  isPro: boolean;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  userData: null,
  loading: true,
  isPro: false,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });

    return () => unsubAuth();
  }, []);

  // Ensure a basic user document exists and keep core profile fields in sync
  useEffect(() => {
    if (!user?.uid) return;

    const ref = doc(db, "users", user.uid);

    setDoc(
      ref,
      {
        email: user.email ?? null,
        displayName: user.displayName ?? null,
      },
      { merge: true }
    ).catch((err) => {
      console.error("Error syncing user profile to Firestore", err);
    });
  }, [user?.uid, user?.email, user?.displayName]);

  useEffect(() => {
    // No user -> no userData
    if (!user?.uid) {
      setUserData(null);
      return;
    }

    const ref = doc(db, "users", user.uid);

    // Real-time updates so Pro unlocks immediately after webhook writes
    const unsubDoc = onSnapshot(
      ref,
      (snap) => {
        if (!snap.exists()) {
          setUserData(null);
          return;
        }
        setUserData(snap.data() as UserData);
      },
      (err) => {
        console.error("onSnapshot users/{uid} error:", err);
        setUserData(null);
      }
    );

    return () => unsubDoc();
  }, [user?.uid]);

  const isPro = useMemo(() => {
    return !!userData?.isPro;
  }, [userData?.isPro]);

  return (
    <AuthContext.Provider value={{ user, userData, loading, isPro }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
