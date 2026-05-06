import Image from "next/image";
import Link from "next/link";

export function ProductSpotlight() {
  return (
    <section className="py-14 bg-[#F3F2EE]">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
          {/* Left – large product image with sale badge */}
          <div className="relative">
            <div className="relative h-[380px] lg:h-[460px] w-full bg-stone-100">
              <Image
                src="https://placehold.co/700x600/f0ece8/3a0f44?text=ageLOC+iO"
                alt="ageLOC LumiSpa iO – featured product"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -top-8 right-0 w-20 h-20 rounded-full bg-brand-purple text-white flex flex-col items-center justify-center text-center shadow-lg">
              <span className="text-[9px] font-medium leading-tight">Sale Of</span>
              <span className="font-lexend font-bold text-sm leading-tight">$29.99</span>
            </div>
          </div>

          {/* Right – product info */}
          <div className="px-6 lg:px-16 py-10 lg:py-0">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-purple mb-4">
              ageLOC® LumiSpa® iO
            </p>
            <h2 className="font-lexend font-bold text-3xl lg:text-4xl text-slate-900 leading-tight mb-4">
              ageLOC® LumiSpa® iO
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-8">
              Elevate your skincare routine
            </p>
            <Link
              href="#"
              className="inline-block bg-brand-purple text-white text-xs font-bold uppercase tracking-widest px-10 py-3 hover:bg-brand-purple-dark transition-colors"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
