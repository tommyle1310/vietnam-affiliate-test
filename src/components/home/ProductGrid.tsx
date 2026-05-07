"use client";

import { useState } from "react";
import { ProductCard, type ProductCardProps } from "./ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const products: ProductCardProps[] = [
  {
    id: "1",
    brand: "ageLOC",
    name: "Pure Pineapple Brightening Serum",
    price: "$14.00",
    originalPrice: "$35.00",
    imageSrc: "https://placehold.co/300x300/f5f3ff/6B21A8?text=Serum",
    saleLabel: "SALE",
  },
  {
    id: "2",
    brand: "ageLOC",
    name: "LumiSpa iO Facial Treatment",
    price: "$14.00",
    originalPrice: "$35.00",
    imageSrc: "https://placehold.co/300x300/ecfdf5/065f46?text=LumiSpa",
    saleLabel: "SALE",
  },
  {
    id: "3",
    brand: "Nu Skin",
    name: "Nutricentials Bioadaptive Moisturiser",
    price: "$14.00",
    originalPrice: "$35.00",
    imageSrc: "https://placehold.co/300x300/eff6ff/1e40af?text=Moisturiser",
    saleLabel: "SALE",
  },
  {
    id: "4",
    brand: "Nu Skin",
    name: "AP-24 Whitening Fluoride Toothpaste",
    price: "$14.00",
    originalPrice: "$35.00",
    imageSrc: "https://placehold.co/300x300/fff7ed/92400e?text=Toothpaste",
  },
];

const VISIBLE = 3;

export function ProductGrid() {
  const [tab, setTab] = useState<"description" | "specifications">("description");
  const [start, setStart] = useState(0);

  return (
    <section className="py-14 bg-[#F3F7F8]">
      <div className="container mx-auto px-4 max-w-7xl">
        <SectionHeading>Most Popular Products</SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
          {/* Left – spotlight text panel – hidden on mobile */}
          <div className="relative bg-slate-50 border border-slate-100 p-8 hidden lg:flex flex-col justify-between overflow-hidden min-h-[280px]">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className="absolute rounded-full bg-brand-teal/20"
                style={{ width: 130 - i * 18, height: 7, top: `${18 + i * 16}%`, right: -16 }}
              />
            ))}
            <div>
              <h3 className="font-lexend font-bold text-2xl text-slate-800 leading-snug mb-3">
                Find out what everyone&apos;s talking about
              </h3>
              <p className="text-slate-500 text-sm">Browse our best</p>
            </div>
          </div>

          {/* Right – tabs + product carousel */}
          <div className="relative lg:col-span-1">
            <button
              onClick={() => setStart((s) => Math.max(0, s - 1))}
              disabled={start === 0}
              className="hidden lg:flex absolute -left-4 top-[40%] -translate-y-1/2 z-10 w-8 h-8 border border-slate-300 bg-white items-center justify-center hover:border-brand-purple hover:text-brand-purple disabled:opacity-30 transition-colors shadow-sm"
              aria-label="Previous"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setStart((s) => Math.min(products.length - VISIBLE, s + 1))}
              disabled={start >= products.length - VISIBLE}
              className="hidden lg:flex absolute -right-4 top-[40%] -translate-y-1/2 z-10 w-8 h-8 border border-slate-300 bg-white items-center justify-center hover:border-brand-purple hover:text-brand-purple disabled:opacity-30 transition-colors shadow-sm"
              aria-label="Next"
            >
              <ChevronRight size={16} />
            </button>
            <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between border-b border-slate-200 mb-6 gap-1">
              <div className="flex gap-4 sm:gap-6">
                {(["description", "specifications"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`pb-2 text-[11px] sm:text-sm font-medium uppercase tracking-wide transition-colors ${
                      tab === t
                        ? "border-b-2 border-brand-purple text-brand-purple"
                        : "text-slate-400 hover:text-slate-700"
                    }`}
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
              <Link href="#" className="text-[11px] sm:text-sm text-slate-500 hover:text-brand-purple transition-colors hover:underline underline-offset-2 pb-1">
                View All &gt;&gt;
              </Link>
            </div>

            {/* Mobile: show all in 2-col grid; Desktop: carousel */}
            <div className="grid grid-cols-2 sm:hidden gap-4">
              {products.map((p) => (
                <ProductCard key={p.id} {...p} />
              ))}
            </div>
            <div className="hidden sm:grid grid-cols-3 gap-4">
              {products.slice(start, start + VISIBLE).map((p) => (
                <ProductCard key={p.id} {...p} />
              ))}
            </div>

            <div className="hidden sm:flex justify-center gap-2 mt-6">
              {Array.from({ length: products.length - VISIBLE + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setStart(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${i === start ? "bg-brand-purple" : "bg-slate-300"}`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
