import { create } from "zustand";

interface AppState {
  cartCount: number;
  searchQuery: string;
  activeCategory: string;
  incrementCart: () => void;
  setSearchQuery: (q: string) => void;
  setActiveCategory: (cat: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  cartCount: 0,
  searchQuery: "",
  activeCategory: "Dresses",
  incrementCart: () => set((state) => ({ cartCount: state.cartCount + 1 })),
  setSearchQuery: (q: string) => set({ searchQuery: q }),
  setActiveCategory: (cat: string) => set({ activeCategory: cat }),
}));
