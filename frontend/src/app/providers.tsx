"use client";

import StoreProvider from "../lib/store-provider";

export default function AppProviders({ children }: { children: React.ReactNode }) {
  return <StoreProvider>{children}</StoreProvider>;
}
