import Link from "next/link";
import { httpInterviewQuestions } from "../_content";

export default function HttpHttpsInterviewQuestionsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Phase 19
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          HTTP & HTTPS Interview Questions
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          Practice short, practical answers for HTTP methods, requests,
          responses, headers, status codes, cookies, sessions, TLS,
          certificates, authentication headers, content types, caching,
          WebSockets, DevTools, curl, and Burp Proxy workflows.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {[
            ["Practical focus", "Explain each answer using browser, curl, or Burp evidence."],
            ["Testing focus", "Connect methods, headers, cookies, and status codes to VAPT checks."],
            ["SOC focus", "Mention logs, alerts, proxy data, TLS errors, and web evidence."],
          ].map(([title, body]) => (
            <section
              key={title}
              className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6"
            >
              <h2 className="text-xl font-bold text-white">{title}</h2>
              <p className="mt-3 leading-7 text-slate-300">{body}</p>
            </section>
          ))}
        </div>

        <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
          <h2 className="text-2xl font-bold text-white">
            100+ Questions with Answers
          </h2>
          <div className="mt-6 grid gap-4">
            {httpInterviewQuestions.map((item) => (
              <article
                key={item.question}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"
              >
                <h3 className="font-semibold text-white">{item.question}</h3>
                <p className="mt-2 leading-7 text-slate-300">{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
            <h2 className="text-2xl font-bold text-white">Cheat sheet</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Define the HTTP concept clearly.</li>
              <li>Say where it appears in DevTools or Burp.</li>
              <li>Give a curl example when relevant.</li>
              <li>Explain VAPT impact and SOC evidence value.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
            <h2 className="text-2xl font-bold text-white">Summary</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Strong HTTP answers are not theory-only. They mention request,
              response, headers, status, cookies, TLS, tooling, and security
              impact.
            </p>
          </div>
        </section>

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
