"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const badges = [
  { name: "ageLOC® LumiSpa® iO",   desc: "2023 Best Cleansing Device Award Winner", org: "NewBeauty Awards",       year: "2024", borderColor: "border-amber-400" },
  { name: "Epoch Baobab Body Butter", desc: "Body Butter Silver Winner",              org: "Beauty Bible 2023",      year: "2023", borderColor: "border-pink-400" },
  { name: "Nu Skin Enterprises",     desc: "2022 Best USA Beauty Brand",             org: "Global Makeup Awards",   year: "2022", borderColor: "border-yellow-500" },
  { name: "Epoch® Yin & Yang Mask",  desc: "2022 Most Sustainable Packaging",       org: "Global Green Beauty",    year: "2022", borderColor: "border-green-500" },
  { name: "ageLOC® Facial Spa",      desc: "2021 Readers' Choice Beauty Award",     org: "InStyle",                year: "2021", borderColor: "border-slate-700" },
  { name: "Nutricentials® Eye Love", desc: "2022 Pure Beauty Award Finalist",       org: "Pure Beauty Global",     year: "2022", borderColor: "border-blue-400" },
  { name: "AP-24 Toothpaste",        desc: "Best Whitening Product 2023",           org: "Dentist Choice Awards",  year: "2023", borderColor: "border-cyan-400" },
  { name: "ageLOC Meta29",           desc: "Best Supplement Innovation 2022",       org: "Health & Wellness Expo", year: "2022", borderColor: "border-violet-500" },
  { name: "LumiSpa Treatment",       desc: "Editor's Pick – Skincare Device",       org: "Allure Magazine",        year: "2023", borderColor: "border-rose-400" },
  { name: "Nu Skin 180° UV Block",   desc: "Best SPF Moisturiser",                  org: "Elle Beauty Awards",     year: "2021", borderColor: "border-orange-400" },
  { name: "Galvanic Body Spa",       desc: "Most Innovative Wellness Device",       org: "CES Beauty Tech",        year: "2022", borderColor: "border-teal-500" },
  { name: "ageLOC Body Shaping Gel", desc: "Best Body Treatment Gold Award",       org: "Beauty Shortlist",       year: "2023", borderColor: "border-lime-500" },
];

const PER_PAGE = 6;
const PER_PAGE_MOBILE = 3;

export function AwardsSection() {
  const [page, setPage] = useState(0);
  const [pageMobile, setPageMobile] = useState(0);
  const totalPages = Math.ceil(badges.length / PER_PAGE);
  const totalPagesMobile = Math.ceil(badges.length / PER_PAGE_MOBILE);
  const visible = badges.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);
  const visibleMobile = badges.slice(pageMobile * PER_PAGE_MOBILE, pageMobile * PER_PAGE_MOBILE + PER_PAGE_MOBILE);

  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <SectionHeading>Award And Recognition</SectionHeading>

        {/* Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between bg-gradient-to-r from-[#f2f1f8] to-[#E1E1E1] mb-10 overflow-hidden">
          <Image
            src="/awards.jpg"
            alt="awards banner"
            width={0}
            height={0}
            sizes="100vw"
            className="h-44 sm:h-32 w-full sm:w-auto object-cover object-center sm:object-left flex-shrink-0"
          />
          <div className="text-center sm:text-right py-4 sm:py-0 pr-0 sm:pr-8">
            <p className="text-xs font-medium uppercase tracking-widest text-slate-500 mb-1">WORLD&apos;S #1 COMPANY FOR</p>
            <p className="font-lexend text-lg sm:text-2xl text-slate-800 leading-snug">
              Beauty &amp; Wellness Device Systems
            </p>
            <p className="text-xs text-slate-400 mt-1">Source: Euromonitor</p>
          </div>
        </div>

        {/* Award badge grid – mobile */}
        <div className="sm:hidden relative px-6">
          <button onClick={() => setPageMobile((p) => Math.max(0, p - 1))} disabled={pageMobile === 0} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-7 h-7 border border-slate-300 bg-white flex items-center justify-center hover:border-brand-purple hover:text-brand-purple disabled:opacity-30 transition-colors shadow-sm" aria-label="Previous awards"><ChevronLeft size={14} /></button>
          <button onClick={() => setPageMobile((p) => Math.min(totalPagesMobile - 1, p + 1))} disabled={pageMobile >= totalPagesMobile - 1} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-7 h-7 border border-slate-300 bg-white flex items-center justify-center hover:border-brand-purple hover:text-brand-purple disabled:opacity-30 transition-colors shadow-sm" aria-label="Next awards"><ChevronRight size={14} /></button>
          <div className="grid grid-cols-3 gap-4">
            {visibleMobile.map((b) => (
              <div key={b.name} className="flex flex-col items-center text-center gap-2">
                <div className={`w-16 h-16 rounded-full border-4 ${b.borderColor} flex items-center justify-center bg-white shadow-sm`}><span className="text-[7px] font-bold text-slate-700 leading-tight text-center px-1">{b.org}</span></div>
                <div><p className="text-[10px] font-semibold text-slate-800 leading-snug mb-0.5">{b.name}</p><p className="text-[9px] text-slate-500 leading-snug">{b.desc}</p></div>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-2 mt-6">{Array.from({ length: totalPagesMobile }).map((_, i) => (<button key={i} onClick={() => setPageMobile(i)} className={`w-2 h-2 rounded-full transition-colors ${i === pageMobile ? "bg-brand-purple" : "bg-slate-300"}`} aria-label={`Page ${i + 1}`} />))}</div>
        </div>

        {/* Award badge grid – desktop */}
        <div className="hidden sm:block relative">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 border border-slate-300 bg-white flex items-center justify-center hover:border-brand-purple hover:text-brand-purple disabled:opacity-30 transition-colors shadow-sm"
            aria-label="Previous awards"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
            className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 border border-slate-300 bg-white flex items-center justify-center hover:border-brand-purple hover:text-brand-purple disabled:opacity-30 transition-colors shadow-sm"
            aria-label="Next awards"
          >
            <ChevronRight size={16} />
          </button>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {visible.map((b) => (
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

        {/* Dots – desktop only */}
        <div className="hidden sm:flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`w-2 h-2 rounded-full transition-colors ${i === page ? "bg-brand-purple" : "bg-slate-300"}`}
              aria-label={`Page ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

