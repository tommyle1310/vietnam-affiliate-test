import Image from "next/image";
import Link from "next/link";

export function NatureScienceSection() {
  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden">
          {/* Left – children image */}
          <div className="relative h-80 lg:h-96 bg-slate-100">
            <Image
              src="https://placehold.co/700x500/d1fae5/065f46?text=Being+a+Force+for+Good"
              alt="Nu Skin – Being a Force for Child"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-8">
              <h3 className="font-lexend font-bold text-white text-xl leading-snug mb-2">
                Being a Force for Child
              </h3>
              <p className="text-white/80 text-sm leading-relaxed max-w-xs">
                Nu Skin&apos;s Force for Good Foundation supports children
                around the world through education and nutrition programmes.
              </p>
              <Link
                href="#"
                className="mt-4 text-brand-teal text-sm font-medium hover:underline"
              >
                Read More →
              </Link>
            </div>
          </div>

          {/* Right – Nature + Science */}
          <div className="bg-slate-50 p-8 lg:p-12 flex flex-col justify-center">
            <p className="text-brand-teal text-xs uppercase tracking-widest font-medium mb-3">
              Nature + Science
            </p>
            <h2 className="font-lexend font-bold text-2xl lg:text-3xl text-brand-purple-dark leading-snug mb-4">
              The Science of
              <br />
              Beautiful Skin
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-sm">
              Our products combine cutting-edge biotechnology with the finest
              natural ingredients to deliver visible, lasting results backed by
              over 30 years of research.
            </p>
            <div className="relative h-48 w-full">
              <Image
                src="https://placehold.co/600x300/ecfdf5/065f46?text=Nature+%2B+Science"
                alt="Nature and Science – botanical ingredients"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
