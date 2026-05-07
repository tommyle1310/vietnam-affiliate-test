import Image from "next/image";
import Link from "next/link";

export function NatureScienceSection() {
  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4 max-w-7xl space-y-6">
        {/* Row 1: image left + text right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 ">
          <div className="relative h-72 lg:h-80">
            <Image
              src="/nature-science-1.jpg"
              alt="Nu Skin – Being a Force for Good"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="bg-[#F7F7F7] p-8 lg:p-12 flex flex-col justify-center">
            <h3 className="font-lexend font-bold text-2xl lg:text-3xl text-slate-900 mb-4">
              Being a Force for Good
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Some call it corporate social responsibility. We call it our
              purpose. Together we’re engaged in initiatives
              worldwide—nourishing thousands of hungry children, funding
              pediatric health and wellness services, or striving for a more
              sustainable future. And sometimes, we’re simply taking meaningful
              steps to improve our local communities. Whatever we do, we believe
              changing the world begins with a single action.
            </p>
            <Link
              href="#"
              className="text-sm font-semibold text-slate-700 hover:text-brand-purple transition-colors underline-offset-2 hover:underline"
            >
              Explore our projects
            </Link>
          </div>
        </div>

        {/* Row 2: text left + image right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 ">
          <div className="bg-[#F7F7F7] p-8 lg:p-12 flex flex-col justify-center">
            <h3 className="font-lexend font-bold text-2xl lg:text-3xl text-slate-900 mb-4">
              Nature + Science
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Capturing the best in nature to bring you the best results is our
              personal mission. We combine powerful ingredients with innovative
              science and technology. The result? World-class products that
              deliver real benefits. And even though we’ve spent more than 30
              years researching aging at the genetic level, Mother Nature
              continually inspires us to push the boundaries of inquiry and
              innovation. We bottle what’s best and bring it right to your door.
            </p>
            <Link
              href="#"
              className="text-sm font-semibold text-slate-700 hover:text-brand-purple transition-colors underline-offset-2 hover:underline"
            >
              Discover more
            </Link>
          </div>
          <div className="relative h-72 lg:h-80">
            <Image
              src="/nature-science-2.jpg"
              alt="Nature and Science – botanical ingredients"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
