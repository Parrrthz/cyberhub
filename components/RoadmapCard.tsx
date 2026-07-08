type RoadmapCardProps = {
  title: string;
  description: string;
  steps: string[];
};

export default function RoadmapCard({
  title,
  description,
  steps,
}: RoadmapCardProps) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-cyan-200/12 bg-[#081011]/80 p-6 shadow-[0_22px_60px_rgba(0,0,0,0.24)] md:p-7">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/45 to-transparent" />
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      <p className="mt-3 leading-7 text-slate-300">{description}</p>

      <ol className="mt-5 space-y-3">
        {steps.map((step, index) => (
          <li key={step} className="group flex gap-3 rounded-xl border border-transparent p-2 text-sm text-slate-300 transition hover:border-white/6 hover:bg-white/[0.025]">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-emerald-200/40 bg-emerald-300 text-xs font-bold text-[#05100c] shadow-[0_0_24px_rgba(16,185,129,0.16)]">
              {index + 1}
            </span>
            <span className="pt-1">{step}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}
