import Image from "next/image";
import Link from "next/link";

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

export function FeaturedCollections() {
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2">
          {collections.map((col, index) => (
            <div
              key={index}
              className={`flex h-60 lg:h-72 bg-white${
                index === 0 ? " border-b sm:border-b-0 sm:border-r border-slate-200" : ""
              }`}
            >
              {/* Text side */}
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

              {/* Image side */}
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
    </section>
  );
}
