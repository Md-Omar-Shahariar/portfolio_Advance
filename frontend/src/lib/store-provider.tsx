"use client";

import { Provider } from "react-redux";
import { useEffect, useState } from "react";
import { makeStore, AppStore } from "./store";
import { logout, setCredentials } from "./authSlice";

const STORAGE_KEY = "portfolio-auth";

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const [store] = useState<AppStore>(() => makeStore());

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        store.dispatch(setCredentials(parsed));
      } catch (err) {
        console.error("Failed to parse auth cache", err);
      }
    }

    const unsubscribe = store.subscribe(() => {
      const state = store.getState().auth;
      if (state?.token) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    });

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && !event.newValue) {
        store.dispatch(logout());
      }
    };
    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
      unsubscribe();
    };
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
