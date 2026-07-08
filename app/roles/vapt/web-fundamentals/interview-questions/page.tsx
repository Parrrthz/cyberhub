import Link from "next/link";
import { webInterviewQuestions } from "../_content";

export default function WebFundamentalsInterviewQuestionsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Phase 16
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Web Fundamentals Interview Questions
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          A practical interview bank for browser behavior, HTTP, DevTools,
          cookies, storage, CORS, authentication, authorization, JWT, servers,
          and databases. Answers are short so learners can revise quickly before
          VAPT, SOC, and web security interviews.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {[
            ["Theory", "Explain each concept in browser, request, response, and server terms."],
            ["Practical", "Use DevTools evidence instead of only memorized definitions."],
            ["Security", "Connect every answer to VAPT impact and SOC investigation value."],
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
            {webInterviewQuestions.map((item) => (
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
            <h2 className="text-2xl font-bold text-white">Cheat Sheet</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Define the concept in one sentence.</li>
              <li>Explain where it appears in browser DevTools.</li>
              <li>Give one HTTP or security example.</li>
              <li>Connect it to VAPT testing or SOC investigation.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
            <h2 className="text-2xl font-bold text-white">Summary</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Strong Web Fundamentals answers are practical: request, response,
              browser evidence, and security impact.
            </p>
          </div>
        </section>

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
