import Link from "next/link";
import type { ReactNode } from "react";
import type { RedTeamModule } from "./_content";

export function SectionCard({ title, children }: { title: string; children: ReactNode }) {
  return <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6 shadow-lg shadow-black/20"><h2 className="text-xl font-bold text-white">{title}</h2><div className="mt-4 leading-7 text-slate-300">{children}</div></section>;
}

export function ListBlock({ items, ordered = false }: { items: string[]; ordered?: boolean }) {
  const className = `${ordered ? "list-decimal" : "list-disc"} space-y-2 pl-5`;
  return ordered ? <ol className={className}>{items.map((item) => <li key={item}>{item}</li>)}</ol> : <ul className={className}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function CodeBlock({ label, lines }: { label: string; lines: string[] }) {
  return <div className="overflow-hidden rounded-xl border border-slate-800 bg-black/60"><p className="border-b border-slate-800 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">{label}</p><pre className="overflow-x-auto p-5 text-sm leading-7 text-cyan-100"><code>{lines.join("\n")}</code></pre></div>;
}

export function EvidencePlaceholder({ caption }: { caption: string }) {
  return <figure className="overflow-hidden rounded-xl border border-dashed border-red-300/30 bg-slate-900/70"><div className="flex aspect-video items-center justify-center bg-[linear-gradient(rgba(248,113,113,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.04)_1px,transparent_1px)] bg-[size:24px_24px] px-5 text-center"><div><p className="text-sm font-semibold uppercase tracking-wider text-red-300">Evidence placeholder</p><p className="mt-2 text-sm text-slate-400">Add a sanitized capture from your isolated lab.</p></div></div><figcaption className="border-t border-slate-800 px-4 py-3 text-sm text-slate-300">{caption}</figcaption></figure>;
}

export function RedTeamModulePage({ moduleItem }: { moduleItem: RedTeamModule }) {
  return <main className="min-h-screen px-6 py-12"><article className="mx-auto max-w-7xl">
    <p className="text-sm font-semibold uppercase tracking-wider text-red-300">{moduleItem.phase} · Red Team</p>
    <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">{moduleItem.title}</h1>
    <p className="mt-5 max-w-4xl leading-7 text-slate-300">{moduleItem.description}</p>
    <div className="mt-6 flex flex-wrap gap-2">{["Authorized Labs", "Defensive Awareness", "ATT&CK", moduleItem.level].map((badge) => <span key={badge} className="rounded-full border border-red-300/25 bg-red-400/10 px-3 py-1 text-sm font-semibold text-red-100">{badge}</span>)}</div>

    <section className="mt-10 rounded-2xl border border-red-300/20 bg-red-400/5 p-6"><h2 className="text-xl font-bold text-white">Safety boundary</h2><p className="mt-3 leading-7 text-slate-300">Use this lesson only in an isolated environment you own or within explicit written authorization. Commands use localhost, documentation ranges, test identities, or reserved domains. Do not target real users, third parties, production systems, or data.</p></section>
    <section className="mt-6 rounded-2xl border border-cyan-300/20 bg-cyan-400/5 p-6"><h2 className="text-xl font-bold text-white">What you will cover</h2><div className="mt-4 flex flex-wrap gap-2">{moduleItem.coverage.map((item) => <span key={item} className="rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-slate-200">{item}</span>)}</div></section>

    <div className="mt-8 grid gap-6 lg:grid-cols-2"><SectionCard title="Theory">{moduleItem.theory}</SectionCard><SectionCard title="Why it is important">{moduleItem.importance}</SectionCard><SectionCard title="Real-world example">{moduleItem.realWorldExample}</SectionCard><SectionCard title="Real Red Team scenario">{moduleItem.redTeamScenario}</SectionCard></div>

    <div className="mt-8 grid gap-6 lg:grid-cols-2"><SectionCard title="Commands"><p className="mb-4 text-sm text-slate-400">These are read-only or inert examples for the named lab targets. Replace nothing with a real target unless it is explicitly listed in signed scope.</p><div className="space-y-3">{moduleItem.commands.map((command) => <code key={command} className="block overflow-x-auto rounded-lg border border-slate-800 bg-black/60 p-3 text-sm text-cyan-200">{command}</code>)}</div></SectionCard><SectionCard title="Tools used"><ListBlock items={moduleItem.tools} /></SectionCard></div>

    <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Methodology</h2><div className="mt-4"><ListBlock items={moduleItem.methodology} ordered /></div></section>
    <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Detection considerations</h2><div className="mt-4"><ListBlock items={moduleItem.detectionConsiderations} /></div></section>

    <section className="mt-8"><h2 className="text-2xl font-bold text-white">Engagement evidence placeholders</h2><div className="mt-5 grid gap-5 md:grid-cols-3"><EvidencePlaceholder caption={`${moduleItem.title}: scope and operator action`} /><EvidencePlaceholder caption={`${moduleItem.title}: control and telemetry outcome`} /><EvidencePlaceholder caption={`${moduleItem.title}: cleanup and reporting evidence`} /></div></section>

    <section className="mt-8 rounded-2xl border border-red-300/20 bg-red-400/5 p-6"><h2 className="text-2xl font-bold text-white">Practical lab</h2><div className="mt-5 grid gap-4 md:grid-cols-3">{moduleItem.labs.map((lab, index) => <div key={lab} className="rounded-xl border border-slate-800 bg-slate-950/75 p-5"><p className="text-sm font-semibold uppercase tracking-wider text-red-300">Task {index + 1}</p><p className="mt-2 leading-7 text-slate-200">{lab}</p></div>)}</div></section>

    <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Interview questions and answers</h2><div className="mt-5 space-y-4">{moduleItem.interviewQuestions.map((item) => <div key={item.question} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"><h3 className="font-semibold text-white">{item.question}</h3><p className="mt-2 leading-7 text-slate-300">{item.answer}</p></div>)}</div></section>

    <div className="mt-8 grid gap-6 lg:grid-cols-2"><SectionCard title="Cheat sheet"><ListBlock items={moduleItem.cheatSheet} /></SectionCard><SectionCard title="Summary">You can now explain {moduleItem.title}, plan a bounded simulation, use safe evidence and commands, identify defensive telemetry, follow a professional engagement method, clean up artifacts, and report outcomes without turning the lesson into an operational intrusion guide.</SectionCard></div>
    <Link href="/roles/red-team" className="mt-10 inline-flex rounded-xl border border-red-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-red-100 transition hover:border-red-300/50 hover:bg-red-400/10">Back to Red Team Dashboard</Link>
  </article></main>;
}
