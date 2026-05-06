import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ChevronDown, ChevronLeft } from "lucide-react";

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

export function HeroBanner() {
  return (
    <section className="flex">
      {/* Left category sidebar – desktop only */}
      <div className="hidden lg:flex flex-col w-[260px] flex-shrink-0 bg-white border-r border-slate-200">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href="#"
            className="flex items-center justify-between px-5 py-3.5 text-sm text-slate-700 border-b border-slate-100 hover:text-brand-purple transition-colors group"
          >
            <span>{cat.name}</span>
            {cat.hasChildren ? (
              <ChevronDown size={13} className="text-slate-400 group-hover:text-brand-purple" />
            ) : (
              <ChevronRight size={13} className="text-slate-400 group-hover:text-brand-purple" />
            )}
          </Link>
        ))}
      </div>

      {/* Hero image */}
      <div className="relative flex-1 h-80 sm:h-[420px] lg:h-[460px] bg-slate-800 overflow-hidden">
        <Image
          src="https://placehold.co/1400x600/1a1520/ffffff?text=."
          alt="Reasonable Price – shop the latest collection"
          fill
          sizes="(max-width: 1024px) 100vw, calc(100vw - 260px)"
          className="object-cover opacity-70"
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/25" />

        {/* Text content – centered */}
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

        {/* Carousel arrows */}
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
    </section>
  );
}
