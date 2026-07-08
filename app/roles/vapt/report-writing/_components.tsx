import Link from "next/link";
import type { ReactNode } from "react";
import type { ReportModule } from "./_content";

function SectionCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6 shadow-lg shadow-black/20">
      <h2 className="text-xl font-bold text-white">{title}</h2>
      <div className="mt-4 leading-7 text-slate-300">{children}</div>
    </section>
  );
}

function ListBlock({ items, ordered = false }: { items: string[]; ordered?: boolean }) {
  const className = `${ordered ? "list-decimal" : "list-disc"} space-y-2 pl-5`;

  return ordered ? (
    <ol className={className}>{items.map((item) => <li key={item}>{item}</li>)}</ol>
  ) : (
    <ul className={className}>{items.map((item) => <li key={item}>{item}</li>)}</ul>
  );
}

function ReportBlock({ label, lines }: { label: string; lines: string[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-black/60">
      <p className="border-b border-slate-800 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">{label}</p>
      <pre className="overflow-x-auto whitespace-pre-wrap p-5 text-sm leading-7 text-cyan-100">
        <code>{lines.join("\n")}</code>
      </pre>
    </div>
  );
}

export function ReportModulePage({ moduleItem }: { moduleItem: ReportModule }) {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">{moduleItem.phase} · Report Writing</p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">{moduleItem.title}</h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">{moduleItem.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {["VAPT Report", "Client Ready", "Professional Writing", moduleItem.level].map((badge) => <span key={badge} className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">{badge}</span>)}
        </div>

        <section className="mt-10 rounded-2xl border border-emerald-300/20 bg-emerald-400/5 p-6">
          <h2 className="text-xl font-bold text-white">What you will cover</h2>
          <div className="mt-4 flex flex-wrap gap-2">{moduleItem.coverage.map((item) => <span key={item} className="rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-slate-200">{item}</span>)}</div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SectionCard title="Theory">{moduleItem.theory}</SectionCard>
          <SectionCard title="Why it is important">{moduleItem.importance}</SectionCard>
          <SectionCard title="Real-world example">{moduleItem.realWorldExample}</SectionCard>
          <SectionCard title="VAPT relevance">{moduleItem.vaptRelevance}</SectionCard>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">Sample report section</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-400">This example uses synthetic organizations, accounts, assets, and evidence. Adapt it to the engagement and remove every placeholder before final delivery.</p>
          <div className="mt-5"><ReportBlock label="Client-ready sample" lines={moduleItem.sampleSection} /></div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SectionCard title="Common mistakes"><ListBlock items={moduleItem.commonMistakes} /></SectionCard>
          <SectionCard title="Industry best practices"><ListBlock items={moduleItem.bestPractices} ordered /></SectionCard>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">Practical exercises</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">{moduleItem.exercises.map((exercise, index) => <div key={exercise} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Exercise {index + 1}</p><p className="mt-2 leading-7 text-slate-200">{exercise}</p></div>)}</div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">Interview questions and answers</h2>
          <div className="mt-5 space-y-4">{moduleItem.interviewQuestions.map((item) => <div key={item.question} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"><h3 className="font-semibold text-white">{item.question}</h3><p className="mt-2 leading-7 text-slate-300">{item.answer}</p></div>)}</div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">Template</h2>
          <div className="mt-5"><ReportBlock label="Reusable writing template" lines={moduleItem.templates} /></div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SectionCard title="Cheat sheet"><ListBlock items={moduleItem.cheatSheet} /></SectionCard>
          <SectionCard title="Summary">You can now explain {moduleItem.title}, produce a professional sample section, avoid common reporting failures, apply industry practices, and adapt a reusable template for web, API, internal, and executive audiences. Review every final draft for accuracy, confidentiality, consistency, actionability, and retest value.</SectionCard>
        </div>

        <Link href="/roles/vapt/report-writing" className="mt-10 inline-flex rounded-xl border border-emerald-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/50 hover:bg-emerald-400/10">Back to Report Writing Dashboard</Link>
      </article>
    </main>
  );
}
