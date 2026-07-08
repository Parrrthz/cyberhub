import Link from "next/link";

type RoleCardProps = {
  title: string;
  slug: string;
  summary: string;
  level: string;
  skills: string[];
};

export default function RoleCard({
  title,
  slug,
  summary,
  level,
  skills,
}: RoleCardProps) {
  const href = [
    "vapt",
    "soc",
    "dfir",
    "cloud-security",
    "red-team",
    "blue-team",
  ].includes(slug)
    ? `/roles/${slug}`
    : "/roles";
  const available = href !== "/roles";
  const lessonEstimate = Math.max(12, skills.length * 6);

  return (
    <Link
      href={href}
      className="group relative flex min-h-80 flex-col overflow-hidden rounded-2xl border border-cyan-200/12 bg-[#081011]/80 p-6 shadow-[0_22px_60px_rgba(0,0,0,0.24)] transition hover:border-emerald-300/35 hover:bg-[#0b1717]/90 hover:shadow-[0_26px_70px_rgba(0,0,0,0.3),0_0_35px_rgba(16,185,129,0.08)]"
    >
      <div className="absolute right-0 top-0 h-28 w-28 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.1),transparent_68%)]" />
      <div className="flex h-full flex-col gap-3">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="w-fit rounded-lg border border-emerald-300/20 bg-emerald-400/8 px-3 py-1 text-xs font-semibold text-emerald-100">
            {level}
          </p>
          <span className="text-xs font-semibold text-slate-500">{available ? `${lessonEstimate}+ lessons` : "Planned path"}</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-white">{title}</h2>
        </div>

        <p className="text-sm leading-6 text-slate-300">{summary}</p>

        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-white/8 bg-black/25 px-2.5 py-1 text-xs text-slate-300"
            >
              {skill}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-5">
          <span className="text-sm font-semibold text-cyan-200">{available ? "Explore learning path" : "View role overview"}</span>
          <span aria-hidden="true" className="text-lg text-emerald-300 transition-transform group-hover:translate-x-1">→</span>
        </div>
      </div>
    </Link>
  );
}
