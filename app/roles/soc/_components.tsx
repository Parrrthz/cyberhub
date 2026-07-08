import Link from "next/link";
import type { ReactNode } from "react";
import type { SocModule } from "./_content";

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
  return ordered ? <ol className={className}>{items.map((item) => <li key={item}>{item}</li>)}</ol> : <ul className={className}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function CodeBlock({ label, lines }: { label: string; lines: string[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-black/60">
      <p className="border-b border-slate-800 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">{label}</p>
      <pre className="overflow-x-auto p-5 text-sm leading-7 text-cyan-100"><code>{lines.join("\n")}</code></pre>
    </div>
  );
}

function ScreenshotPlaceholder({ caption }: { caption: string }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-dashed border-cyan-300/30 bg-slate-900/70">
      <div className="flex aspect-video items-center justify-center bg-[linear-gradient(rgba(34,211,238,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.04)_1px,transparent_1px)] bg-[size:24px_24px] px-5 text-center">
        <div><p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">Screenshot placeholder</p><p className="mt-2 text-sm text-slate-400">Add a sanitized screenshot from your own SOC lab.</p></div>
      </div>
      <figcaption className="border-t border-slate-800 px-4 py-3 text-sm text-slate-300">{caption}</figcaption>
    </figure>
  );
}

export function SocModulePage({ moduleItem }: { moduleItem: SocModule }) {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">{moduleItem.phase} · SOC Analyst</p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">{moduleItem.title}</h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">{moduleItem.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">{["Blue Team", "Investigation", "Detection", moduleItem.level].map((badge) => <span key={badge} className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">{badge}</span>)}</div>

        <section className="mt-10 rounded-2xl border border-emerald-300/20 bg-emerald-400/5 p-6"><h2 className="text-xl font-bold text-white">What you will cover</h2><div className="mt-4 flex flex-wrap gap-2">{moduleItem.coverage.map((item) => <span key={item} className="rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-slate-200">{item}</span>)}</div></section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SectionCard title="Theory">{moduleItem.theory}</SectionCard>
          <SectionCard title="Why it is important">{moduleItem.importance}</SectionCard>
          <SectionCard title="Real-world example">{moduleItem.realWorldExample}</SectionCard>
          <SectionCard title="Real SOC scenario">{moduleItem.socScenario}</SectionCard>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Realistic sanitized log example</h2><p className="mt-3 max-w-3xl leading-7 text-slate-400">Documentation addresses, domains, hashes, users, and hosts are synthetic. Preserve raw timestamps and fields in a real case, but redact secrets and unnecessary personal data before sharing.</p><div className="mt-5"><CodeBlock label="Investigation evidence" lines={moduleItem.logExample} /></div></section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Investigation workflow</h2><ListBlock items={moduleItem.workflow} ordered /></section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SectionCard title="Commands"><div className="space-y-3">{moduleItem.commands.map((command) => <code key={command} className="block overflow-x-auto rounded-lg border border-slate-800 bg-black/60 p-3 text-sm text-cyan-200">{command}</code>)}</div></SectionCard>
          <SectionCard title="Tools used"><ListBlock items={moduleItem.tools} /></SectionCard>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Detection logic</h2><div className="mt-5"><CodeBlock label="Rule and tuning notes" lines={moduleItem.detectionLogic} /></div></section>

        <section className="mt-8"><h2 className="text-2xl font-bold text-white">SOC screenshot placeholders</h2><p className="mt-3 max-w-3xl leading-7 text-slate-400">Capture the alert, pivots, and disposition while completing the exercise. Redact tokens, email content, personal data, customer names, and internal infrastructure before sharing.</p><div className="mt-5 grid gap-5 md:grid-cols-3">{moduleItem.screenshots.map((caption) => <ScreenshotPlaceholder key={caption} caption={caption} />)}</div></section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Practical lab</h2><div className="mt-5 grid gap-4 md:grid-cols-3">{moduleItem.labs.map((lab, index) => <div key={lab} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Task {index + 1}</p><p className="mt-2 leading-7 text-slate-200">{lab}</p></div>)}</div></section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Interview questions and answers</h2><div className="mt-5 space-y-4">{moduleItem.interviewQuestions.map((item) => <div key={item.question} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"><h3 className="font-semibold text-white">{item.question}</h3><p className="mt-2 leading-7 text-slate-300">{item.answer}</p></div>)}</div></section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2"><SectionCard title="Cheat sheet"><ListBlock items={moduleItem.cheatSheet} /></SectionCard><SectionCard title="Summary">You can now explain {moduleItem.title}, read its core telemetry, investigate a realistic alert, use relevant commands and tools, write or validate detection logic, and document a defensible SOC disposition. Repeat the lab until your timeline clearly separates observed facts, analyst inference, unknowns, confidence, and next action.</SectionCard></div>

        <Link href="/roles/soc" className="mt-10 inline-flex rounded-xl border border-emerald-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/50 hover:bg-emerald-400/10">Back to SOC Dashboard</Link>
      </article>
    </main>
  );
}
