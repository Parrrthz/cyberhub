import Link from "next/link";
import { linuxModules } from "./_content";

export default function LinuxDashboardPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          VAPT learning module
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-6xl">
          Linux Learning Dashboard
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          Learn Linux from terminal basics to VAPT-ready enumeration, logs,
          services, permissions, scripting, and privilege escalation concepts.
          Every phase is built for studying, practice, interviews, SOC work,
          and real-world security testing.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {["Beginner to Job-ready", "Linux", "VAPT", "SOC", "Static Content"].map(
            (badge) => (
              <span
                key={badge}
                className="rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3 py-1 text-sm font-semibold text-cyan-100"
              >
                {badge}
              </span>
            ),
          )}
        </div>

        <section className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {linuxModules.map((module) => (
            <Link
              key={module.slug}
              href={`/roles/vapt/linux/${module.slug}`}
              className="group block rounded-2xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-slate-900/90 hover:shadow-cyan-950/30"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
                    {module.phase}
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-white">
                    <span className="mr-2">{module.icon}</span>
                    {module.dashboardTitle}
                  </h2>
                </div>
                <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-300">
                  {module.level}
                </span>
              </div>
              <p className="mt-4 leading-7 text-slate-300">
                {module.description}
              </p>
              <p className="mt-5 text-sm font-semibold text-cyan-200 transition group-hover:text-cyan-100">
                Start learning
              </p>
            </Link>
          ))}
        </section>
      </section>
    </main>
  );
}
