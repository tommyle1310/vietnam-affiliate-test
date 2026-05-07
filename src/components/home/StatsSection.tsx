import { SectionHeading } from "@/components/ui/SectionHeading";
import Link from "next/link";

const stats = [
  { value: "25+",   label: "Years of Giving",                              href: null },
  { value: "20+",   label: "Current Social Projects",                      href: "#" },
  { value: "850M+", label: "Meals Donated through Nourish the Children",   href: "#" },
];

export function StatsSection() {
  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <SectionHeading>The Nu Skin Way</SectionHeading>

        <div className="border border-slate-200 px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-start sm:items-center">
            <div>
              <h2 className="font-lexend font-regular text-2xl lg:text-3xl text-slate-900 leading-snug">
                Nu Skin,<br />Improving Lives Everyday
              </h2>
            </div>
            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              {stats.map((s) => (
                <div key={s.value}>
                  <p className="font-lexend font-bold text-2xl lg:text-3xl text-slate-900 mb-1">{s.value}</p>
                  {s.href ? (
                    <Link href={s.href} className="text-xs text-slate-600 leading-snug underline underline-offset-2 hover:text-brand-purple transition-colors">
                      {s.label}
                    </Link>
                  ) : (
                    <p className="text-xs text-slate-600 leading-snug">{s.label}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
