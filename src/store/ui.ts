"use client";

import { create } from "zustand";

/**
 * Shared client UI state only (ARCHITECTURE.md §9): never server data.
 * The cart drawer opens from the header and after "add to cart".
 */
type UiState = {
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
};

export const useUiStore = create<UiState>((set) => ({
  cartOpen: false,
  setCartOpen: (cartOpen) => set({ cartOpen }),
}));
