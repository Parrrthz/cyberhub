import Link from "next/link";
import { tools, toolSections } from "@/data/tools";

export default function ToolsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <div className="border-b border-cyan-300/10 pb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">Cybersecurity toolkit</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold text-white md:text-5xl">Understand where each security tool fits in the workflow</h1>
          <p className="mt-5 max-w-3xl leading-7 text-slate-300">Choose tools by objective, practice them only in authorized environments, and focus on interpreting output instead of memorizing commands.</p>
          <Link href="/search?q=tool" className="mt-6 inline-flex rounded-lg border border-emerald-300/35 bg-emerald-400/15 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/60">Search tools and lessons</Link>
        </div>

        <nav aria-label="Tool categories" className="flex flex-wrap gap-2 border-b border-cyan-300/10 py-6">
          {toolSections.map((section) => <a key={section} href={`#${section.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm font-semibold text-slate-300 transition hover:border-cyan-300/40 hover:text-cyan-100">{section}</a>)}
        </nav>

        <div className="divide-y divide-cyan-300/10">
          {toolSections.map((section) => {
            const sectionTools = tools.filter((tool) => tool.section === section);
            return (
              <section key={section} id={section.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="scroll-mt-24 py-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">Tool category</p>
                <h2 className="mt-2 text-2xl font-bold text-white">{section}</h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {sectionTools.map((tool) => (
                    <article key={tool.name} className="rounded-xl border border-slate-800 bg-slate-950/75 p-6 shadow-lg shadow-black/15 transition hover:border-cyan-300/30">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">{tool.category}</p>
                          <h3 className="mt-2 text-xl font-bold text-white">{tool.name}</h3>
                        </div>
                        <span className="rounded-full border border-slate-700 px-2.5 py-1 text-xs text-slate-400">{section}</span>
                      </div>
                      <p className="mt-4 leading-6 text-slate-400">{tool.usedFor}</p>
                      <div className="mt-4 rounded-lg border border-white/5 bg-slate-900/70 p-4 text-sm leading-6 text-slate-300"><span className="font-semibold text-emerald-300">Practice:</span> {tool.beginnerUse}</div>
                      {tool.href && <Link href={tool.href} className="mt-5 inline-flex text-sm font-semibold text-cyan-300 transition hover:text-cyan-100">Open related learning module</Link>}
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>
    </main>
  );
}
