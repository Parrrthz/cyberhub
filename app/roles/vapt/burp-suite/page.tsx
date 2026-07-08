import Link from "next/link";
import { burpModules } from "./_content";

const supportingPages = [
  {
    title: "Interview Questions",
    href: "/roles/vapt/burp-suite/interview-questions",
    description: "110 short-answer questions covering the complete Burp workflow.",
  },
  {
    title: "Labs",
    href: "/roles/vapt/burp-suite/labs",
    description: "Thirteen guided practical exercises for authorized lab targets.",
  },
];

export default function BurpSuiteDashboardPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-orange-300">
          VAPT learning module
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-6xl">
          Burp Suite Learning Dashboard
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          Learn Burp Suite as a practical web testing workspace: capture traffic,
          map authorized applications, repeat and compare requests, manage
          sessions, test WebSockets, use extensions responsibly, and preserve
          report-ready evidence.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {["Manual testing", "HTTP", "Web security", "VAPT", "Authorized labs"].map(
            (badge) => (
              <span
                key={badge}
                className="rounded-full border border-orange-300/25 bg-orange-400/10 px-3 py-1 text-sm font-semibold text-orange-100"
              >
                {badge}
              </span>
            ),
          )}
        </div>

        <section className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {burpModules.map((moduleItem) => (
            <Link
              key={moduleItem.slug}
              href={`/roles/vapt/burp-suite/${moduleItem.slug}`}
              className="group block rounded-2xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:border-orange-300/50 hover:bg-slate-900/90 hover:shadow-orange-950/30"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-orange-300">
                    {moduleItem.phase}
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-white">
                    {moduleItem.title}
                  </h2>
                </div>
                <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-300">
                  {moduleItem.level}
                </span>
              </div>
              <p className="mt-4 leading-7 text-slate-300">
                {moduleItem.description}
              </p>
              <p className="mt-5 text-sm font-semibold text-orange-200 transition group-hover:text-orange-100">
                Start practical lesson
              </p>
            </Link>
          ))}

          {supportingPages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="group block rounded-2xl border border-cyan-300/20 bg-cyan-400/5 p-6 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-cyan-400/10"
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
                Practice and prepare
              </p>
              <h2 className="mt-3 text-2xl font-bold text-white">{page.title}</h2>
              <p className="mt-4 leading-7 text-slate-300">{page.description}</p>
              <p className="mt-5 text-sm font-semibold text-cyan-200">
                Open section
              </p>
            </Link>
          ))}
        </section>
      </section>
    </main>
  );
}
