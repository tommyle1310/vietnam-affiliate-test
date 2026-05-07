"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, Heart, ShoppingCart } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { useAppStore, ALL_PRODUCTS, type Product } from "@/store/useAppStore";

export function Header() {
  const { cartCount } = useCart();
  const setSearchQuery = useAppStore((state) => state.setSearchQuery);
  const router = useRouter();

  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const skipDebounce = useRef(false);

  // Debounced suggestions — 300 ms after typing stops
  useEffect(() => {
    if (skipDebounce.current) {
      skipDebounce.current = false;
      return;
    }
    const trimmed = inputValue.trim();
    if (!trimmed) {
      setSuggestions([]);
      setOpen(false);
      return;
    }
    const timer = setTimeout(() => {
      const q = trimmed.toLowerCase();
      const matches = ALL_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      ).slice(0, 6);
      setSuggestions(matches);
      setOpen(matches.length > 0);
    }, 300);
    return () => clearTimeout(timer);
  }, [inputValue]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function handleSubmit(e?: React.FormEvent) {
    if (e) e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setSearchQuery(trimmed);
    setOpen(false);
    router.push("/detail");
  }

  function handleSelect(product: Product) {
    skipDebounce.current = true;
    setInputValue(product.name);
    setSuggestions([]);
    setOpen(false);
    setSearchQuery(product.name);
    router.push("/detail");
  }

  return (
    <header className="bg-white border-b border-slate-200 py-3">
      <div className="container mx-auto px-4 flex items-center gap-3 max-w-7xl">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <span className="font-lexend font-bold text-xl text-brand-purple-dark tracking-tight">
            Nu<span className="text-brand-purple">Skin</span>
            <span className="text-brand-teal">.</span>
          </span>
        </Link>

        {/* Search + dropdown */}
        <div ref={containerRef} className="relative flex flex-1 min-w-0">
          <form onSubmit={handleSubmit} className="flex flex-1 items-center min-w-0">
            <Input
              type="text"
              placeholder="Search for products"
              aria-label="Search for products"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onFocus={() => suggestions.length > 0 && setOpen(true)}
              onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
              className="rounded-none rounded-l border-r-0 h-9 focus-visible:ring-0 focus-visible:border-slate-400"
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

          {/* Dropdown suggestions */}
          {open && (
            <div className="absolute top-full left-0 right-0 z-50 bg-white border border-slate-200 shadow-lg mt-0.5 max-h-80 overflow-y-auto">
              {suggestions.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onMouseDown={() => handleSelect(product)}
                  className="w-full flex items-center gap-3 px-3 py-2 hover:bg-slate-50 transition-colors text-left"
                >
                  <div className="relative w-10 h-10 flex-shrink-0 bg-slate-100">
                    <Image
                      src={product.imageSrc}
                      alt={product.name}
                      fill
                      sizes="40px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-wider text-slate-400">{product.brand}</p>
                    <p className="text-sm text-slate-800 truncate">{product.name}</p>
                  </div>
                  <span className="text-sm font-semibold text-brand-purple flex-shrink-0">{product.price}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Wishlist + Cart */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            className="hidden sm:flex items-center gap-1 text-slate-600 hover:text-brand-purple transition-colors"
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
