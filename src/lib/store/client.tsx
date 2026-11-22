"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { StoreView } from "./types";

type StoreValue = { store: StoreView; stores: StoreView[] };

const StoreContext = createContext<StoreValue | null>(null);

/** Hands the server-loaded Store Views to Client Components. */
export function StoreProvider({
  store,
  stores,
  children,
}: StoreValue & { children: ReactNode }) {
  return <StoreContext value={{ store, stores }}>{children}</StoreContext>;
}

export function useStore(): StoreValue {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside <StoreProvider>");
  return value;
}
