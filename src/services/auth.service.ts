
import {
    onAuthStateChanged,
    signInAnonymously,
    type User,
  } from "firebase/auth";
  
  import { auth } from "@/lib/firebase";
  
  let anonymousSignInPromise: Promise<User> | null = null;
  
  export async function ensureAnonymousAuth(): Promise<User> {
    if (typeof window === "undefined") {
      throw new Error("Authentication must run in the browser.");
    }
  
    await auth.authStateReady();
  
    if (auth.currentUser) {
      return auth.currentUser;
    }
  
    if (!anonymousSignInPromise) {
      anonymousSignInPromise = signInAnonymously(auth)
        .then(({ user }) => user)
        .finally(() => {
          anonymousSignInPromise = null;
        });
    }
  
    return anonymousSignInPromise;
  }
  
  export function subscribeToAuthChanges(
    callback: (user: User | null) => void
  ) {
    return onAuthStateChanged(auth, callback);
  }
  
  export function getCurrentUser(): User | null {
    return auth.currentUser;
  }
  