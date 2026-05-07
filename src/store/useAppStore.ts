import { create } from "zustand";

export type Product = {
  id: string;
  brand: string;
  name: string;
  price: string;
  originalPrice?: string;
  imageSrc: string;
  saleLabel?: string;
};

export const ALL_PRODUCTS: Product[] = [
  { id: "1", brand: "ageLOC", name: "Pure Pineapple Brightening Serum", price: "$14.00", originalPrice: "$35.00", imageSrc: "https://placehold.co/300x300/f5f3ff/6B21A8?text=Serum", saleLabel: "SALE" },
  { id: "2", brand: "ageLOC", name: "LumiSpa iO Facial Treatment", price: "$14.00", originalPrice: "$35.00", imageSrc: "https://placehold.co/300x300/ecfdf5/065f46?text=LumiSpa", saleLabel: "SALE" },
  { id: "3", brand: "Nu Skin", name: "Nutricentials Bioadaptive Moisturiser", price: "$14.00", originalPrice: "$35.00", imageSrc: "https://placehold.co/300x300/eff6ff/1e40af?text=Moisturiser", saleLabel: "SALE" },
  { id: "4", brand: "Nu Skin", name: "AP-24 Whitening Fluoride Toothpaste", price: "$14.00", originalPrice: "$35.00", imageSrc: "https://placehold.co/300x300/fff7ed/92400e?text=Toothpaste" },
  { id: "5", brand: "ageLOC", name: "Meta29 Anti-Aging Supplement", price: "$22.00", originalPrice: "$55.00", imageSrc: "https://placehold.co/300x300/fef9c3/78350f?text=Meta29", saleLabel: "SALE" },
  { id: "6", brand: "Nu Skin", name: "Epoch Baobab Body Butter", price: "$18.00", originalPrice: "$40.00", imageSrc: "https://placehold.co/300x300/fce7f3/9d174d?text=BodyButter" },
  { id: "7", brand: "ageLOC", name: "Tru Face Essence Ultra", price: "$30.00", originalPrice: "$65.00", imageSrc: "https://placehold.co/300x300/dcfce7/14532d?text=TruFace", saleLabel: "SALE" },
  { id: "8", brand: "Nu Skin", name: "Epoch Yin & Yang Mask", price: "$12.00", originalPrice: "$28.00", imageSrc: "https://placehold.co/300x300/e0f2fe/0c4a6e?text=YinYang" },
  { id: "9", brand: "Nu Skin", name: "Nutricentials Eye Love Serum", price: "$16.00", originalPrice: "$38.00", imageSrc: "https://placehold.co/300x300/fef3c7/92400e?text=EyeLove" },
  { id: "10", brand: "ageLOC", name: "Galvanic Spa Treatment Gel", price: "$25.00", originalPrice: "$50.00", imageSrc: "https://placehold.co/300x300/f1f5f9/334155?text=GalvanicGel", saleLabel: "SALE" },
  { id: "11", brand: "Nu Skin", name: "180° UV Block Hydrator SPF 35", price: "$20.00", originalPrice: "$45.00", imageSrc: "https://placehold.co/300x300/ecfccb/365314?text=SPF35" },
  { id: "12", brand: "ageLOC", name: "Body Shaping Gel", price: "$28.00", originalPrice: "$60.00", imageSrc: "https://placehold.co/300x300/fae8ff/701a75?text=BodyGel", saleLabel: "SALE" },
];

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
