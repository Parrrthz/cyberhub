import Link from "next/link";
import type { ReactNode } from "react";
import type { ApiModule } from "./_content";

function SectionCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6 shadow-lg shadow-black/20">
      <h2 className="text-xl font-bold text-white">{title}</h2>
      <div className="mt-4 leading-7 text-slate-300">{children}</div>
    </section>
  );
}

function ListBlock({ items, ordered = false }: { items: string[]; ordered?: boolean }) {
  const classes = `${ordered ? "list-decimal" : "list-disc"} space-y-2 pl-5`;
  return ordered ? (
    <ol className={classes}>{items.map((item) => <li key={item}>{item}</li>)}</ol>
  ) : (
    <ul className={classes}>{items.map((item) => <li key={item}>{item}</li>)}</ul>
  );
}

function CodeBlock({ lines, label }: { lines: string[]; label: string }) {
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

export function ApiModulePage({ moduleItem }: { moduleItem: ApiModule }) {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
          {moduleItem.phase} · API Testing
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          {moduleItem.title}
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          {moduleItem.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {["API Security", "VAPT", "Hands-on", moduleItem.level].map((badge) => (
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
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">API request and response</h2>
          <div className="mt-5 grid gap-6 lg:grid-cols-2">
            <CodeBlock label="Raw API request" lines={moduleItem.requestExample} />
            <CodeBlock label="Raw API response" lines={moduleItem.responseExample} />
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <CodeBlock
              label="Authentication flow example"
              lines={[
                "1. Client sends credentials or authorization code over TLS.",
                "2. Identity service validates credentials, MFA, client, and context.",
                "3. Server issues a short-lived access token.",
                "4. Client sends Authorization: Bearer <token>.",
                "5. API validates token, then separately authorizes action and object.",
              ]}
            />
            <CodeBlock
              label="JSON test record"
              lines={[
                "{",
                `  \"topic\": \"${moduleItem.title}\",`,
                '  "identity": "lab-user-a",',
                '  "token": "eyJ...REDACTED...signature",',
                '  "expectedAuthorization": "allow-own-object",',
                '  "actualStatus": 200',
                "}",
              ]}
            />
          </div>
        </section>

        <div className="mt-8 grid gap-6 xl:grid-cols-3">
          <SectionCard title="Burp Suite demonstration">
            <ListBlock items={moduleItem.burpDemo} ordered />
          </SectionCard>
          <SectionCard title="Postman demonstration">
            <ListBlock items={moduleItem.postmanDemo} ordered />
          </SectionCard>
          <SectionCard title="Curl workflow">
            <div className="space-y-3">
              {moduleItem.curlCommands.map((command) => (
                <code key={command} className="block overflow-x-auto rounded-lg border border-slate-800 bg-black/60 p-3 text-sm text-cyan-200">
                  {command}
                </code>
              ))}
            </div>
          </SectionCard>
        </div>

        <section className="mt-8 rounded-2xl border border-amber-300/20 bg-amber-400/5 p-6">
          <h2 className="text-xl font-bold text-white">Authentication and authorization checks</h2>
          <div className="mt-4 grid gap-4 text-slate-300 md:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <h3 className="font-semibold text-white">Authentication</h3>
              <p className="mt-2 leading-7">Repeat the baseline with no token, a malformed token, an expired lab token, and a token issued for the wrong audience. Never place active tokens in URLs or screenshots.</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <h3 className="font-semibold text-white">Authorization</h3>
              <p className="mt-2 leading-7">Use two supplied users and one permitted admin role. Keep the request identical while changing only subject, object, or function, then confirm both response and server-side state.</p>
            </div>
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SectionCard title="Common mistakes"><ListBlock items={moduleItem.commonMistakes} /></SectionCard>
          <SectionCard title="Security impact">{moduleItem.securityImpact}</SectionCard>
          <SectionCard title="Remediation basics"><ListBlock items={moduleItem.remediation} /></SectionCard>
          <SectionCard title="Safe practice targets">
            Use OWASP crAPI, VAmPI, Juice Shop running locally, PortSwigger Web Security Academy, httpbin.org for harmless echo requests, or an API you have explicit authorization to test. Do not probe real customer, internal, cloud metadata, or third-party services without written permission.
          </SectionCard>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SectionCard title="VAPT relevance">
            {moduleItem.title} helps a VAPT tester map API trust boundaries, separate authentication from authorization, validate input and business rules, and preserve reproducible request-response evidence for a finding.
          </SectionCard>
          <SectionCard title="SOC relevance">
            SOC analysts use the same request, token, identity, endpoint, and response knowledge to investigate API alerts, identify abuse patterns, correlate gateway and application logs, and explain impact to engineering teams.
          </SectionCard>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">Practical labs</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {moduleItem.labs.map((lab, index) => (
              <div key={lab} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
                <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Lab {index + 1}</p>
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

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SectionCard title="Cheat sheet"><ListBlock items={moduleItem.cheatSheet} /></SectionCard>
          <SectionCard title="Summary">
            You can now explain {moduleItem.title}, reproduce its baseline in Burp, Postman, and curl, test authentication and authorization safely, recognize common mistakes and impact, and recommend practical remediation. Repeat the lab until your evidence clearly separates expected and actual behavior.
          </SectionCard>
        </div>

        <Link href="/roles/vapt/api-testing" className="mt-10 inline-flex rounded-xl border border-emerald-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/50 hover:bg-emerald-400/10">
          Back to API Testing Dashboard
        </Link>
      </article>
    </main>
  );
}
