import { create } from "zustand";

interface AppState {
  cartCount: number;
  searchQuery: string;
  incrementCart: () => void;
  setSearchQuery: (q: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  cartCount: 0,
  searchQuery: "",
  incrementCart: () => set((state) => ({ cartCount: state.cartCount + 1 })),
  setSearchQuery: (q: string) => set({ searchQuery: q }),
}));
