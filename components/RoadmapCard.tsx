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
  const estimatedWeeks = Math.max(4, steps.length * 2);
  return (
    <article className="relative overflow-hidden rounded-2xl border border-cyan-200/12 bg-[#081011]/80 p-6 shadow-[0_22px_60px_rgba(0,0,0,0.24)] md:p-7">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/45 to-transparent" />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        <span className="rounded-full border border-cyan-300/20 bg-cyan-400/8 px-3 py-1 text-xs font-semibold text-cyan-100">~{estimatedWeeks} weeks</span>
      </div>
      <p className="mt-3 leading-7 text-slate-300">{description}</p>

      <div className="mt-5 flex items-center gap-3 text-xs font-semibold text-slate-400">
        <span>{steps.length} milestones</span>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-900"><div className="h-full w-[8%] rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300" /></div>
        <span>Start</span>
      </div>

      <ol className="mt-5 space-y-3">
        {steps.map((step, index) => (
          <li key={step} className="group relative flex gap-3 rounded-xl border border-transparent p-2 text-sm text-slate-300 transition hover:border-white/6 hover:bg-white/[0.025]">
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
