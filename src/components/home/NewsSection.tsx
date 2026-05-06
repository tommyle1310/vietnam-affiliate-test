import Image from "next/image";
import Link from "next/link";

const newsItems = [
  {
    id: "1",
    headline: "Nu Skin Named Among Top 100 Beauty Brands Globally",
    date: "March 12, 2026",
    image: "https://placehold.co/400x250/f3e8ff/6B21A8?text=News+1",
    alt: "Nu Skin brand recognition news",
  },
  {
    id: "2",
    headline: "ageLOC LumiSpa iO Wins Best Device at Beauty Awards 2026",
    date: "February 28, 2026",
    image: "https://placehold.co/400x250/ecfdf5/065f46?text=News+2",
    alt: "ageLOC LumiSpa iO award",
  },
  {
    id: "3",
    headline: "Force for Good Foundation Reaches 1 Million Children",
    date: "January 15, 2026",
    image: "https://placehold.co/400x250/eff6ff/1e40af?text=News+3",
    alt: "Force for Good milestone",
  },
];

export function NewsSection() {
  return (
    <section className="py-14 bg-slate-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-10">
          <h2 className="font-lexend font-bold text-2xl sm:text-3xl text-brand-purple-dark inline-flex items-center gap-3">
            <span className="h-px w-10 bg-brand-teal hidden sm:block" />
            Nu Skin Is The News
            <span className="h-px w-10 bg-brand-teal hidden sm:block" />
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsItems.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 flex flex-col"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <p className="text-xs text-slate-400 mb-2">{item.date}</p>
                <h3 className="font-lexend font-semibold text-sm text-slate-800 leading-snug flex-1 mb-4">
                  {item.headline}
                </h3>
                <Link
                  href="#"
                  className="text-xs text-brand-purple font-medium hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
