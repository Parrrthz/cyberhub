export default function StatsSection() {
  const stats = [
    { value: "15+", label: "Roles" },
    { value: "100+", label: "Topics" },
    { value: "500+", label: "Interview Questions" },
    { value: "50+", label: "Labs" },
    { value: "20+", label: "Tools Guides" },
  ];

  return (
    <section className="px-6 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-white md:text-4xl">
          CyberHub Statistics
        </h2>

        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-cyan-200/10 bg-[#081011]/70 shadow-[0_24px_70px_rgba(0,0,0,0.25)] backdrop-blur-xl md:grid-cols-5">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`relative p-6 text-center md:p-7 ${index < stats.length - 1 ? "border-b border-r border-white/7 md:border-b-0" : ""}`}
            >
              <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/30 to-transparent" />
              <h3 className="bg-gradient-to-b from-white to-emerald-200 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                {stat.value}
              </h3>
              <p className="mt-2 text-xs font-medium uppercase tracking-wider text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
