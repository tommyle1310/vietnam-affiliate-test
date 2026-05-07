"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ChevronLeft, ChevronRight } from "lucide-react";

const newsItems = [
  {
    id: "1",
    headline: "38 New Beauty Products Our Editors Are Loving This December",
    image: "https://placehold.co/300x380/e8dff5/551760?text=News+1",
    alt: "Beauty products",
  },
  {
    id: "2",
    headline: "38 New Beauty Products Our Editors Are Loving This December",
    image: "https://placehold.co/300x380/fde8ee/c44b4b?text=News+2",
    alt: "Beauty news",
  },
  {
    id: "3",
    headline: "38 New Beauty Products Our Editors Are Loving This December",
    image: "https://placehold.co/300x380/e8f0fd/1a3c8a?text=News+3",
    alt: "News feature",
  },
  {
    id: "4",
    headline: "38 New Beauty Products Our Editors Are Loving",
    image: "https://placehold.co/300x380/fde8f8/8a1a7a?text=News+4",
    alt: "News",
  },
];

export function NewsSection() {
  const [slide, setSlide] = useState(0);

  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <SectionHeading>Nu Skin In The News</SectionHeading>

        <div className="flex items-stretch gap-0">
          {/* Left: news list */}
          <div className="flex-1 min-w-0">
            {/* Mobile: single-item carousel */}
            <div className="sm:hidden">
              <div className="flex justify-end mb-4">
                <Link href="#" className="text-sm text-slate-500 hover:text-brand-purple underline underline-offset-2 transition-colors">
                  View All &gt;&gt;
                </Link>
              </div>
              <Link href="#" className="group flex flex-col">
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <Image
                    src={newsItems[slide].image}
                    alt={newsItems[slide].alt}
                    fill
                    sizes="100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-xs text-slate-700 leading-snug">{newsItems[slide].headline}</p>
              </Link>
              <div className="flex items-center justify-center gap-4 mt-5">
                <button
                  onClick={() => setSlide((s) => Math.max(0, s - 1))}
                  disabled={slide === 0}
                  className="w-8 h-8 border border-slate-300 bg-white flex items-center justify-center hover:border-brand-purple hover:text-brand-purple disabled:opacity-30 transition-colors shadow-sm"
                  aria-label="Previous"
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="flex gap-2">
                  {newsItems.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSlide(i)}
                      className={`h-1.5 rounded-full transition-all ${i === slide ? "w-8 bg-brand-purple" : "w-2 bg-slate-300"}`}
                      aria-label={`Slide ${i + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => setSlide((s) => Math.min(newsItems.length - 1, s + 1))}
                  disabled={slide === newsItems.length - 1}
                  className="w-8 h-8 border border-slate-300 bg-white flex items-center justify-center hover:border-brand-purple hover:text-brand-purple disabled:opacity-30 transition-colors shadow-sm"
                  aria-label="Next"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Desktop: 2–4 col grid with arrows */}
            <div className="hidden sm:block relative px-6">
              <div className="flex justify-end mb-4">
                <Link href="#" className="text-sm text-slate-500 hover:text-brand-purple underline underline-offset-2 transition-colors">
                  View All &gt;&gt;
                </Link>
              </div>
              <button
                onClick={() => setSlide((s) => Math.max(0, s - 1))}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 border border-slate-300 bg-white flex items-center justify-center hover:border-brand-purple hover:text-brand-purple transition-colors shadow-sm"
                aria-label="Previous"
              >
                <ChevronLeft size={16} />
              </button>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {newsItems.map((item) => (
                  <Link key={item.id} href="#" className="group flex flex-col">
                    <div className="relative h-64 overflow-hidden bg-slate-100">
                      <Image src={item.image} alt={item.alt} fill sizes="25vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                    </div>
                    <p className="mt-3 text-xs text-slate-700 leading-snug line-clamp-3">{item.headline}</p>
                  </Link>
                ))}
              </div>
              <button
                onClick={() => setSlide((s) => s + 1)}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 border border-slate-300 bg-white flex items-center justify-center hover:border-brand-purple hover:text-brand-purple transition-colors shadow-sm"
                aria-label="Next"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Right: full-height poster – desktop only */}
          <div className="hidden lg:block w-64 xl:w-72 flex-shrink-0 relative">
            <Image src="/news-banner.jpg" alt="Nu Skin In The News feature" fill sizes="288px" className="object-cover" />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-6">
              <p className="text-white font-lexend font-bold text-3xl leading-tight mb-3">News</p>
              <p className="text-white/80 text-sm leading-relaxed">Nu Skin In The News</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
