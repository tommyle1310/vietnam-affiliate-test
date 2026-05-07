"use client";

import { useAppStore, ALL_PRODUCTS } from "@/store/useAppStore";
import { ProductCard } from "@/components/home/ProductCard";

export function SearchResult() {
  const searchQuery = useAppStore((state) => state.searchQuery);

  const results = searchQuery
    ? ALL_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : ALL_PRODUCTS;

  return (
    <div className="bg-white min-h-[60vh] py-10">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Textarea hiển thị nội dung vừa nhập */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-slate-600 mb-2">
            Nội dung tìm kiếm:
          </label>
          <textarea
            readOnly
            value={searchQuery}
            rows={4}
            className="w-full rounded-md border border-slate-300 bg-slate-50 px-4 py-3 text-slate-800 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-purple"
            placeholder="(chưa có nội dung tìm kiếm)"
          />
        </div>

        <div className="mb-6 flex items-center gap-3">
          <h2 className="font-lexend font-bold text-xl text-slate-800">
            {searchQuery ? `Results for "${searchQuery}"` : "All Products"}
          </h2>
          <span className="text-sm text-slate-400">({results.length} items)</span>
        </div>

        {results.length === 0 ? (
          <div className="py-20 text-center text-slate-400">
            No products found for &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {results.map((p) => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

