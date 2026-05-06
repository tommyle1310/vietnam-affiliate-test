"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ChevronDown, ChevronLeft } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

const categories = [
  { name: "Dresses", hasChildren: true },
  { name: "Shirts", hasChildren: false },
  { name: "Jeans", hasChildren: false },
  { name: "Swimwear", hasChildren: false },
  { name: "Sleepwear", hasChildren: false },
  { name: "Sportswear", hasChildren: false },
  { name: "Jumpsuits", hasChildren: false },
  { name: "Blazers", hasChildren: false },
  { name: "Jackets", hasChildren: false },
  { name: "Shoes", hasChildren: false },
];

const collections = [
  {
    tag: "PREFER CUSTOMER 2025",
    title: "Winter Collection",
    href: "#",
    image: "https://placehold.co/600x400/e8e0f0/4a1d96?text=Winter+Collection",
    alt: "Winter Collection – two models in casual outfits",
  },
  {
    tag: "PREFER CUSTOMER 2025",
    title: "Winter Collection",
    href: "#",
    image: "https://placehold.co/600x400/dce8f0/1e3a5f?text=Winter+Collection+2",
    alt: "Winter Collection – group of friends shopping",
  },
];

export function HeroBanner() {
  const activeCategory = useAppStore((s) => s.activeCategory);
  const setActiveCategory = useAppStore((s) => s.setActiveCategory);

  return (
    <section>
      <div className="container mx-auto max-w-7xl flex">
        {/* Left category sidebar – desktop only, spans hero + collections */}
        <div className="hidden lg:flex flex-col w-[260px] flex-shrink-0 bg-white border-r border-slate-200">
          {/* Categories header */}
          <div className="flex items-center justify-between px-5 py-3.5 bg-brand-purple text-white text-sm font-semibold flex-shrink-0">
            <span>Categories</span>
            <ChevronDown size={13} />
          </div>
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex items-center justify-between px-5 py-3.5 text-sm border-b border-slate-100 transition-colors group w-full text-left ${
                activeCategory === cat.name
                  ? "text-brand-purple font-semibold bg-brand-purple/10 border-l-2 border-l-brand-purple"
                  : "text-slate-700 hover:text-brand-purple"
              }`}
            >
              <span>{cat.name}</span>
              {cat.hasChildren ? (
                <ChevronDown size={13} className={activeCategory === cat.name ? "text-brand-purple" : "text-slate-400 group-hover:text-brand-purple"} />
              ) : (
                <ChevronRight size={13} className={activeCategory === cat.name ? "text-brand-purple" : "text-slate-400 group-hover:text-brand-purple"} />
              )}
            </button>
          ))}
        </div>

        {/* Right column: hero + featured collections */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Hero image */}
          <div className="relative h-80 sm:h-[420px] lg:h-[460px] bg-slate-800 overflow-hidden">
            <Image
              src="https://placehold.co/1400x600/1a1520/ffffff?text=."
              alt="Reasonable Price – shop the latest collection"
              fill
              sizes="(max-width: 1024px) 100vw, calc(100vw - 260px)"
              className="object-cover opacity-70"
              priority
            />
            <div className="absolute inset-0 bg-black/25" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
              <p className="text-white/90 text-xs sm:text-sm font-medium tracking-[0.25em] uppercase mb-4">
                10% OFF YOUR FIRST ORDER
              </p>
              <h1 className="font-lexend font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6 drop-shadow">
                Reasonable Price
              </h1>
              <Link
                href="#"
                className="inline-block border-2 border-white text-white text-sm font-semibold px-10 py-3 hover:bg-white hover:text-slate-900 transition-all"
              >
                Shop Now
              </Link>
            </div>
            <button
              aria-label="Previous slide"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/70 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              aria-label="Next slide"
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/70 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          {/* Featured collections – directly below hero, same right column */}
          <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-slate-200 bg-white">
            {collections.map((col, index) => (
              <div
                key={index}
                className={`flex h-60 lg:h-72 bg-white${
                  index === 0 ? " border-b sm:border-b-0 sm:border-r border-slate-200" : ""
                }`}
              >
                <div className="flex flex-col justify-center px-8 lg:px-10 flex-1 min-w-0">
                  <p className="text-[11px] text-slate-400 font-medium uppercase tracking-widest mb-2">
                    {col.tag}
                  </p>
                  <h3 className="font-lexend font-bold text-xl lg:text-2xl text-slate-800 mb-5 leading-snug">
                    {col.title}
                  </h3>
                  <Link
                    href={col.href}
                    className="inline-block border border-brand-purple text-brand-purple text-xs font-medium px-5 py-2 w-fit hover:bg-brand-purple hover:text-white transition-colors"
                  >
                    Shop Now
                  </Link>
                </div>
                <div className="relative w-44 sm:w-48 lg:w-64 flex-shrink-0 overflow-hidden">
                  <Image
                    src={col.image}
                    alt={col.alt}
                    fill
                    sizes="(max-width: 640px) 40vw, (max-width: 1024px) 25vw, 256px"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

