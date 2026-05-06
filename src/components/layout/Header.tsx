"use client";

import Link from "next/link";
import { Search, Heart, ShoppingCart } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { useSearch } from "@/hooks/useSearch";

export function Header() {
  const { cartCount } = useCart();
  const { inputValue, handleChange, handleSubmit } = useSearch();

  return (
    <header className="bg-white border-b border-slate-200 py-3">
      <div className="container mx-auto px-4 flex items-center gap-4 max-w-7xl">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <span className="font-lexend font-bold text-xl text-brand-purple-dark tracking-tight">
            Nu<span className="text-brand-purple">Skin</span>
            <span className="text-brand-teal">.</span>
          </span>
        </Link>

        {/* Search */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-1 max-w-xl mx-auto items-center"
        >
          <Input
            type="text"
            placeholder="Search for products"
            aria-label="Search for products"
            value={inputValue}
            onChange={handleChange}
            className="rounded-none rounded-l border-r-0 h-9"
          />
          <Button
            type="submit"
            size="icon"
            aria-label="Submit search"
            className="rounded-none rounded-r h-9 w-9 flex-shrink-0"
          >
            <Search size={15} />
          </Button>
        </form>

        {/* Wishlist + Cart */}
        <div className="flex items-center gap-5 flex-shrink-0">
          <button
            className="flex items-center gap-1 text-slate-600 hover:text-brand-purple transition-colors"
            aria-label="Wishlist, 0 items"
          >
            <Heart size={20} />
            <span className="text-sm">0</span>
          </button>

          <button
            className="flex items-center gap-1 text-slate-600 hover:text-brand-purple transition-colors"
            aria-label={`Cart, ${cartCount} items`}
          >
            <ShoppingCart size={20} />
            <span className="text-sm">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
