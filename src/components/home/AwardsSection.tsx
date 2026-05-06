const awards = [
  { label: "Expert\nReview", sub: "2024" },
  { label: "No.1 Skin\nCare Brand", sub: "Global" },
  { label: "Cruelty\nFree", sub: "Certified" },
  { label: "Eco\nFriendly", sub: "Packaging" },
  { label: "Beauty &\nWellness", sub: "Award" },
];

export function AwardsSection() {
  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-10">
          <h2 className="font-lexend font-bold text-2xl sm:text-3xl text-brand-purple-dark inline-flex items-center gap-3">
            <span className="h-px w-10 bg-brand-teal hidden sm:block" />
            Award And Recognition
            <span className="h-px w-10 bg-brand-teal hidden sm:block" />
          </h2>
          <p className="text-xs uppercase tracking-widest text-brand-teal font-medium mt-2">
            APPOINTED IN COMPARISON TO 1% IN BEAUTY &amp; WELLNESS DEVICE SYSTEMS
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {awards.map((award) => (
            <div key={award.label} className="flex flex-col items-center gap-2">
              {/* Badge circle */}
              <div className="w-20 h-20 rounded-full border-4 border-brand-purple flex items-center justify-center bg-white shadow-sm">
                <span className="text-[9px] font-lexend font-bold text-brand-purple text-center leading-tight whitespace-pre-line px-1">
                  {award.label}
                </span>
              </div>
              <span className="text-xs text-slate-500">{award.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
