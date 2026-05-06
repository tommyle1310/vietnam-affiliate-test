import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";

const badges = [
  { name: "ageLOC\u00ae LumiSpa\u00ae iO",  desc: "2023 Best Cleansing Device Award Winner", org: "NewBeauty Awards", year: "2024", borderColor: "border-amber-400" },
  { name: "Epoch Baobab Body Butter",      desc: "Body Butter Silver Winner",              org: "Beauty Bible 2023",  year: "2023", borderColor: "border-pink-400" },
  { name: "Nu Skin Enterprises",           desc: "2022 Best USA Beauty Brand",             org: "Global Makeup Awards", year: "2022", borderColor: "border-yellow-500" },
  { name: "Epoch\u00ae Yin & Yang Mask",    desc: "2022 Most Sustainable Packaging",       org: "Global Green Beauty", year: "2022", borderColor: "border-green-500" },
  { name: "ageLOC\u00ae Facial Spa",        desc: "2021 Readers\u2019 Choice Beauty Award", org: "InStyle",            year: "2021", borderColor: "border-slate-700" },
  { name: "Nutricentials\u00ae Eye Love",   desc: "2022 Pure Beauty Award Finalist",       org: "Pure Beauty Global",  year: "2022", borderColor: "border-blue-400" },
];

export function AwardsSection() {
  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <SectionHeading>Award And Recognition</SectionHeading>

        {/* Banner */}
        <div className="flex flex-col sm:flex-row items-center gap-6 bg-slate-100 px-8 py-6 mb-10">
          <div className="flex gap-4 flex-shrink-0">
            {["Device+1", "Device+2", "Device+3"].map((label) => (
              <div key={label} className="relative w-16 h-20 sm:w-20 sm:h-24">
                <Image
                  src={`https://placehold.co/100x120/e0dce8/551760?text=${label}`}
                  alt={label}
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
          <div className="text-center sm:text-left sm:ml-6">
            <p className="text-xs font-medium uppercase tracking-widest text-slate-500 mb-1">WORLD&apos;S #1 COMPANY FOR</p>
            <p className="font-lexend font-bold text-xl sm:text-2xl text-slate-800 leading-snug">
              Beauty &amp; Wellness Device Systems
            </p>
            <p className="text-xs text-slate-400 mt-1">Source: Euromonitor</p>
          </div>
        </div>

        {/* Award badge row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {badges.map((b) => (
            <div key={b.name} className="flex flex-col items-center text-center gap-3">
              <div className={`w-20 h-20 rounded-full border-4 ${b.borderColor} flex items-center justify-center bg-white shadow-sm`}>
                <span className="text-[8px] font-bold text-slate-700 leading-tight text-center whitespace-pre-line px-1">
                  {b.org}
                </span>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-800 leading-snug mb-0.5">{b.name}</p>
                <p className="text-[10px] text-slate-500 leading-snug">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
