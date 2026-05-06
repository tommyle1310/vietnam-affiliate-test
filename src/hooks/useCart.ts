"use client";

import { useAppStore } from "@/store/useAppStore";

export function useCart() {
  const cartCount = useAppStore((state) => state.cartCount);
  const incrementCart = useAppStore((state) => state.incrementCart);

  return {
    cartCount,
    addToCart: incrementCart,
  };
}
