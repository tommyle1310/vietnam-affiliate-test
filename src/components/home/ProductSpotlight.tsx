import Image from "next/image";
import Link from "next/link";

export function ProductSpotlight() {
  return (
    <section className="py-14 bg-slate-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left – decorative text */}
          <div className="relative">
            {/* Teal stripe */}
            <div className="absolute -left-4 top-0 w-1 h-full bg-brand-teal hidden lg:block" />
            <p className="text-xs uppercase tracking-widest text-brand-teal font-medium mb-3">
              Nu Skin — Best Seller
            </p>
            <h2 className="font-lexend font-bold text-3xl lg:text-4xl text-brand-purple-dark leading-snug mb-4">
              Find out what
              <br />
              everyone&apos;s
              <br />
              talking about
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-4 max-w-sm">
              Browse our best
            </p>
          </div>

          {/* Right – product image + info */}
          <div className="flex flex-col sm:flex-row gap-8 items-center">
            <div className="relative w-52 h-52 flex-shrink-0">
              <Image
                src="https://placehold.co/300x300/f5f3ff/6B21A8?text=ageLOC+iO"
                alt="ageLOC LumiSpa iO – featured product"
                fill
                sizes="208px"
                className="object-contain"
              />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-medium mb-1">
                ageLOC
              </p>
              <h3 className="font-lexend font-bold text-xl text-brand-purple-dark mb-2">
                ageLOC LumiSpa iO
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-5 max-w-xs">
                A revolutionary facial treatment device powered by ageLOC
                science that cleanses and rejuvenates skin simultaneously.
              </p>
              <Link
                href="#"
                className="inline-block bg-brand-purple text-white text-sm font-medium px-6 py-2.5 hover:bg-brand-purple-dark transition-colors"
              >
                Find Out More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
