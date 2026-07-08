import Link from "next/link";
import type { ReactNode } from "react";
import type { BurpModule } from "./_content";

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6 shadow-lg shadow-black/20">
      <h2 className="text-xl font-bold text-white">{title}</h2>
      <div className="mt-4 leading-7 text-slate-300">{children}</div>
    </section>
  );
}

function ListBlock({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ScreenshotPlaceholder({ caption }: { caption: string }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-dashed border-cyan-300/30 bg-slate-900/70">
      <div className="flex aspect-video items-center justify-center bg-[linear-gradient(rgba(34,211,238,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.05)_1px,transparent_1px)] bg-[size:24px_24px] px-5 text-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
            Screenshot placeholder
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Add a redacted screenshot from your own authorized lab session.
          </p>
        </div>
      </div>
      <figcaption className="border-t border-slate-800 px-4 py-3 text-sm text-slate-300">
        {caption}
      </figcaption>
    </figure>
  );
}

export function BurpModulePage({ moduleItem }: { moduleItem: BurpModule }) {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-orange-300">
          {moduleItem.phase} · Burp Suite
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          {moduleItem.title}
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          {moduleItem.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {["Burp Suite", "VAPT", "Hands-on", moduleItem.level].map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-orange-300/25 bg-orange-400/10 px-3 py-1 text-sm font-semibold text-orange-100"
            >
              {badge}
            </span>
          ))}
        </div>

        <section className="mt-10 rounded-2xl border border-orange-300/20 bg-orange-400/5 p-6">
          <h2 className="text-xl font-bold text-white">What you will cover</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {moduleItem.coverage.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SectionCard title="Theory">{moduleItem.theory}</SectionCard>
          <SectionCard title="Why it is important">
            {moduleItem.importance}
          </SectionCard>
          <SectionCard title="Real-world example">
            {moduleItem.realWorldExample}
          </SectionCard>
          <SectionCard title="Real-world practical scenario">
            {moduleItem.practicalScenario}
          </SectionCard>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6 shadow-lg shadow-black/20">
          <h2 className="text-2xl font-bold text-white">Burp demonstration</h2>
          <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
            <ol className="list-decimal space-y-3 pl-5 leading-7 text-slate-300">
              {moduleItem.burpDemo.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-200">
              <code>{moduleItem.requestExample.join("\n")}</code>
            </pre>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-white">
            Burp screenshot placeholders
          </h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-400">
            Capture these views while completing the lab. Redact credentials,
            tokens, personal data, and customer hostnames before sharing them.
          </p>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {moduleItem.screenshots.map((caption) => (
              <ScreenshotPlaceholder key={caption} caption={caption} />
            ))}
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SectionCard title="VAPT relevance">
            {moduleItem.title} helps a VAPT tester establish a baseline, change
            one controlled variable, validate server-side behavior, and retain
            reproducible request-and-response evidence for reporting. Its use
            must remain inside the written scope and rules of engagement.
          </SectionCard>
          <SectionCard title="SOC relevance">
            SOC analysts can use the same HTTP knowledge to reproduce a web
            alert safely, inspect headers and sessions, understand attacker
            traffic, compare normal and suspicious responses, and provide
            developers with precise indicators without testing production
            systems destructively.
          </SectionCard>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">Practical labs</h2>
          <p className="mt-3 leading-7 text-amber-100">
            Practice only on PortSwigger Web Security Academy labs, a local
            OWASP Juice Shop instance, httpbin.org for harmless request
            inspection, or another system you have explicit permission to test.
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {moduleItem.labs.map((lab, index) => (
              <div
                key={lab}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"
              >
                <p className="text-sm font-semibold uppercase tracking-wider text-orange-300">
                  Lab {index + 1}
                </p>
                <p className="mt-2 leading-7 text-slate-200">{lab}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">
            Interview questions and answers
          </h2>
          <div className="mt-5 space-y-4">
            {moduleItem.interviewQuestions.map((item) => (
              <div
                key={item.question}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"
              >
                <h3 className="font-semibold text-white">{item.question}</h3>
                <p className="mt-2 leading-7 text-slate-300">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SectionCard title="Cheat sheet">
            <ListBlock items={moduleItem.cheatSheet} />
          </SectionCard>
          <SectionCard title="Summary">
            You now understand the purpose and safe workflow of {moduleItem.title},
            can demonstrate it with an authorized request, know what evidence to
            capture, and can explain its value in VAPT and SOC work. Repeat the
            labs until you can establish a baseline, make one intentional change,
            verify the result, and communicate the conclusion clearly.
          </SectionCard>
        </div>

        <Link
          href="/roles/vapt/burp-suite"
          className="mt-10 inline-flex rounded-xl border border-orange-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-orange-100 transition hover:border-orange-300/50 hover:bg-orange-400/10"
        >
          Back to Burp Suite Dashboard
        </Link>
      </article>
    </main>
  );
}
