const stats = [
  { value: "20+", label: "Years of Science" },
  { value: "30+", label: "Countries Served" },
  { value: "1000+", label: "Products Sold Daily" },
];

export function StatsSection() {
  return (
    <section className="py-14 bg-brand-purple-dark text-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left */}
          <div>
            <p className="text-brand-teal text-xs uppercase tracking-widest font-medium mb-3">
              The Nu Skin Way
            </p>
            <h2 className="font-lexend font-bold text-3xl lg:text-4xl leading-snug">
              Nu Skin.
              <br />
              Improving Lives Everyday
            </h2>
          </div>

          {/* Right – stats */}
          <div className="grid grid-cols-3 gap-6">
            {stats.map((stat) => (
              <div key={stat.value} className="text-center">
                <p className="font-lexend font-bold text-3xl text-brand-teal">
                  {stat.value}
                </p>
                <p className="text-xs text-slate-300 mt-1 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
