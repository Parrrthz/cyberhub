import Link from "next/link";
import type { ReactNode } from "react";
import type { OwaspModule } from "./_content";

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

function MessageBlock({ label, lines }: { label: string; lines: string[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-black/60">
      <p className="border-b border-slate-800 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
        {label}
      </p>
      <pre className="overflow-x-auto p-5 text-sm leading-7 text-cyan-100">
        <code>{lines.join("\n")}</code>
      </pre>
    </div>
  );
}

export function OwaspModulePage({ moduleItem }: { moduleItem: OwaspModule }) {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
          {moduleItem.phase} · OWASP Top 10:2021
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          {moduleItem.code} {moduleItem.title}
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          {moduleItem.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {[moduleItem.code, "OWASP", "VAPT", "Hands-on", moduleItem.level].map((badge) => (
            <span key={badge} className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">
              {badge}
            </span>
          ))}
        </div>

        <section className="mt-10 rounded-2xl border border-emerald-300/20 bg-emerald-400/5 p-6">
          <h2 className="text-xl font-bold text-white">What you will cover</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {moduleItem.coverage.map((item) => (
              <span key={item} className="rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-slate-200">
                {item}
              </span>
            ))}
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SectionCard title="Simple explanation">{moduleItem.explanation}</SectionCard>
          <SectionCard title="Why it is important">{moduleItem.importance}</SectionCard>
          <SectionCard title="Real-world example">{moduleItem.realWorldExample}</SectionCard>
          <SectionCard title="Real-world practical scenario">{moduleItem.practicalScenario}</SectionCard>
          <SectionCard title="How to detect"><ListBlock items={moduleItem.detect} ordered /></SectionCard>
          <SectionCard title="How to exploit safely in labs"><ListBlock items={moduleItem.safeExploit} ordered /></SectionCard>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">Evidence example</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-400">
            These values are synthetic. Replace them only with identities and data supplied by your authorized lab, then redact session material before sharing evidence.
          </p>
          <div className="mt-5 grid gap-6 lg:grid-cols-2">
            <MessageBlock label="Controlled lab request" lines={moduleItem.requestExample} />
            <MessageBlock label="Observed lab response" lines={moduleItem.responseExample} />
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SectionCard title="Business impact">{moduleItem.businessImpact}</SectionCard>
          <SectionCard title="Tools used"><ListBlock items={moduleItem.tools} /></SectionCard>
          <SectionCard title="VAPT relevance">{moduleItem.vaptRelevance}</SectionCard>
          <SectionCard title="SOC relevance">{moduleItem.socRelevance}</SectionCard>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">Burp Suite workflow</h2>
          <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_1.05fr]">
            <ListBlock items={moduleItem.burpWorkflow} ordered />
            <div className="rounded-xl border border-amber-300/15 bg-amber-400/5 p-5">
              <h3 className="font-semibold text-amber-100">Lab safety boundary</h3>
              <p className="mt-3 leading-7 text-slate-300">
                Use PortSwigger Web Security Academy, local OWASP Juice Shop or WebGoat, isolated vulnerable samples, or a target with explicit written authorization. Coordinate brute-force, automated, upload, OAST, high-volume, and state-changing tests before running them.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {moduleItem.labs.map((lab, index) => (
              <div key={lab} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
                <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Step {index + 1}</p>
                <p className="mt-2 leading-7 text-slate-200">{lab}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">Interview questions and answers</h2>
          <div className="mt-5 space-y-4">
            {moduleItem.interviewQuestions.map((item) => (
              <div key={item.question} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
                <h3 className="font-semibold text-white">{item.question}</h3>
                <p className="mt-2 leading-7 text-slate-300">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">Remediation</h2>
          <ListBlock items={moduleItem.remediation} ordered />
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SectionCard title="Cheat sheet"><ListBlock items={moduleItem.cheatSheet} /></SectionCard>
          <SectionCard title="Summary">
            You can now explain {moduleItem.code} {moduleItem.title}, identify likely attack surface, establish a clean baseline, validate one safe lab hypothesis in Burp, describe business and detection impact, and recommend root-cause remediation. Repeat the exercise until your evidence clearly separates expected and actual behavior.
          </SectionCard>
        </div>

        <Link href="/roles/vapt/owasp-top-10" className="mt-10 inline-flex rounded-xl border border-emerald-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/50 hover:bg-emerald-400/10">
          Back to OWASP Top 10 Dashboard
        </Link>
      </article>
    </main>
  );
}
