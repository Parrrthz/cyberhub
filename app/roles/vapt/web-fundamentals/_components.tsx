import Link from "next/link";
import type { ReactNode } from "react";
import type { WebModule, WebTopic } from "./_content";

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
      <h3 className="text-xl font-bold text-white">{title}</h3>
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

function CodeBlock({ lines }: { lines: string[] }) {
  return (
    <div className="space-y-2">
      {lines.map((line) => (
        <code
          key={line}
          className="block overflow-x-auto rounded-lg border border-slate-800 bg-slate-900 p-3 text-sm text-cyan-200"
        >
          {line}
        </code>
      ))}
    </div>
  );
}

export function WebTopicBlock({ topic }: { topic: WebTopic }) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6 shadow-lg shadow-black/20">
      <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
        Web fundamentals topic
      </p>
      <h2 className="mt-3 text-3xl font-bold text-white">{topic.title}</h2>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <SectionCard title="Theory">{topic.theory}</SectionCard>
        <SectionCard title="Why it is important">{topic.importance}</SectionCard>
        <SectionCard title="Real World Example">
          {topic.realWorldExample}
        </SectionCard>
        <SectionCard title="Real World Practical Scenario">
          {topic.practicalScenario}
        </SectionCard>
        <SectionCard title="Browser Demonstration">
          <ListBlock items={topic.browserDemo} />
        </SectionCard>
        <SectionCard title="Developer Tools Demonstration">
          <ListBlock items={topic.devToolsDemo} />
        </SectionCard>
        <SectionCard title="VAPT Relevance">{topic.vaptRelevance}</SectionCard>
        <SectionCard title="SOC Relevance">{topic.socRelevance}</SectionCard>
        <SectionCard title="Commands">
          <CodeBlock lines={topic.commands} />
        </SectionCard>
        <SectionCard title="Practical Lab">
          <ListBlock items={topic.practicalLab} />
        </SectionCard>
      </div>

      <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
        <h3 className="text-xl font-bold text-white">
          Interview Questions and Answers
        </h3>
        <div className="mt-4 space-y-4">
          {topic.interviewQuestions.map((item) => (
            <div
              key={item.question}
              className="rounded-xl border border-slate-800 bg-slate-900/70 p-4"
            >
              <p className="font-semibold text-white">{item.question}</p>
              <p className="mt-2 leading-7 text-slate-300">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <SectionCard title="Cheat Sheet">
          <ListBlock items={topic.cheatSheet} />
        </SectionCard>
        <SectionCard title="Summary">{topic.summary}</SectionCard>
      </div>
    </article>
  );
}

export function WebModulePage({ module }: { module: WebModule }) {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          {module.phase}
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          {module.title}
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          {module.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {["Web", "DevTools", "VAPT", module.level].map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3 py-1 text-sm font-semibold text-cyan-100"
            >
              {badge}
            </span>
          ))}
        </div>

        {module.topics.length > 0 ? (
          <section className="mt-10">
            <h2 className="text-2xl font-bold text-white">Topics</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {module.topics.map((topic) => (
                <Link
                  key={topic.slug}
                  href={`/roles/vapt/web-fundamentals/${module.slug}/${topic.slug}`}
                  className="group block rounded-2xl border border-slate-800 bg-slate-950/80 p-5 transition hover:-translate-y-1 hover:border-cyan-300/45 hover:bg-slate-900/90"
                >
                  <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
                    Topic page
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-white">
                    {topic.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {topic.importance}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-cyan-200 group-hover:text-cyan-100">
                    Open topic
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-10 space-y-8">
          {module.topics.map((topic) => (
            <WebTopicBlock key={topic.slug} topic={topic} />
          ))}
        </div>

        <Link
          href="/roles/vapt/web-fundamentals"
          className="mt-10 inline-flex rounded-xl border border-cyan-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-cyan-100 transition hover:border-cyan-300/45 hover:bg-cyan-400/10"
        >
          Back to Web Fundamentals Dashboard
        </Link>
      </section>
    </main>
  );
}

export function WebIndividualTopicPage({
  module,
  topic,
}: {
  module: WebModule;
  topic: WebTopic;
}) {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          {module.phase} / {module.title}
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          {topic.title}
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          {topic.theory}
        </p>
        <div className="mt-10">
          <WebTopicBlock topic={topic} />
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href={`/roles/vapt/web-fundamentals/${module.slug}`}
            className="inline-flex rounded-xl border border-cyan-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-cyan-100 transition hover:border-cyan-300/45 hover:bg-cyan-400/10"
          >
            Back to {module.title}
          </Link>
          <Link
            href="/roles/vapt/web-fundamentals"
            className="inline-flex rounded-xl border border-slate-700 bg-slate-950/70 px-5 py-3 font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
          >
            Web Dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
