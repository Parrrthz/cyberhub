import Link from "next/link";
import type { ReactNode } from "react";
import type { HttpModule, HttpTopic } from "./_content";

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

function HttpTopicBlock({ topic }: { topic: HttpTopic }) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6 shadow-lg shadow-black/20">
      <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
        HTTP & HTTPS topic
      </p>
      <h2 className="mt-3 text-3xl font-bold text-white">{topic.title}</h2>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <SectionCard title="Simple explanation">
          {topic.simpleExplanation}
        </SectionCard>
        <SectionCard title="Why it is important">{topic.importance}</SectionCard>
        <SectionCard title="Real-world example">
          {topic.realWorldExample}
        </SectionCard>
        <SectionCard title="Real-world practical scenario">
          {topic.practicalScenario}
        </SectionCard>
        <SectionCard title="Browser DevTools demonstration">
          <ListBlock items={topic.devToolsDemo} />
        </SectionCard>
        <SectionCard title="Burp Suite relevance">
          {topic.burpRelevance}
        </SectionCard>
        <SectionCard title="VAPT relevance">{topic.vaptRelevance}</SectionCard>
        <SectionCard title="SOC relevance">{topic.socRelevance}</SectionCard>
        <SectionCard title="Commands">
          <CodeBlock lines={topic.commands} />
        </SectionCard>
        <SectionCard title="Practical lab">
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
        <SectionCard title="Cheat sheet">
          <ListBlock items={topic.cheatSheet} />
        </SectionCard>
        <SectionCard title="Summary">{topic.summary}</SectionCard>
      </div>
    </article>
  );
}

export function HttpModulePage({ module }: { module: HttpModule }) {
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
          {["HTTP", "HTTPS", "DevTools", "Burp", module.level].map((badge) => (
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
            <h2 className="text-2xl font-bold text-white">Subtopics</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {module.topics.map((topic) => (
                <div
                  key={topic.title}
                  className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5"
                >
                  <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
                    Study block
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-white">
                    {topic.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {topic.importance}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-10 space-y-8">
          {module.topics.map((topic) => (
            <HttpTopicBlock key={topic.title} topic={topic} />
          ))}
        </div>

        <Link
          href="/roles/vapt/http-https"
          className="mt-10 inline-flex rounded-xl border border-cyan-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-cyan-100 transition hover:border-cyan-300/45 hover:bg-cyan-400/10"
        >
          Back to HTTP & HTTPS Dashboard
        </Link>
      </section>
    </main>
  );
}
