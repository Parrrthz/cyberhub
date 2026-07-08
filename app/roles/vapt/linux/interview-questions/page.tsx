import Link from "next/link";
import { linuxInterviewQuestions } from "../_content";

export default function LinuxInterviewQuestionsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Phase 14
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Linux Interview Questions
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          A focused Linux interview bank for VAPT, SOC, junior administrator,
          and security analyst preparation. These questions cover commands,
          filesystem concepts, permissions, services, logs, networking, Bash,
          enumeration, and security basics.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {[
            ["Meaning", "Linux interviews test whether you can operate and explain a system from the command line."],
            ["Purpose", "Use these questions to revise concepts, practice short answers, and prepare for practical rounds."],
            ["VAPT and SOC Relevance", "Linux knowledge helps testers enumerate systems and helps SOC analysts investigate incidents."],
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
            {linuxInterviewQuestions.map((item) => (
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
              <li>Explain command meaning, syntax, options, and output.</li>
              <li>Connect every command to administration, VAPT, or SOC use.</li>
              <li>Practice with safe local labs before interviews.</li>
              <li>Keep answers short, practical, and evidence-based.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
            <h2 className="text-2xl font-bold text-white">Summary</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Master the command, explain the output, then connect it to a real
              security workflow. That is the Linux interview pattern.
            </p>
          </div>
        </section>

        <Link
          href="/roles/vapt/linux"
          className="mt-10 inline-flex rounded-xl border border-cyan-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-cyan-100 transition hover:border-cyan-300/45 hover:bg-cyan-400/10"
        >
          Back to Linux Dashboard
        </Link>
      </section>
    </main>
  );
}
