import Link from "next/link";
import { burpInterviewQuestions } from "../_content";

const interviewWorkflow = [
  "Answer the question aloud in 30 to 60 seconds.",
  "Name the exact Burp tab, control, or workflow involved.",
  "Give one safe example from PortSwigger Web Security Academy.",
  "State the authorization boundary and evidence you would preserve.",
];

export default function BurpInterviewQuestionsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-orange-300">
          Burp Suite · Interview preparation
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          110 Burp Suite Interview Questions with Answers
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          Revise Burp terminology, practical workflows, evidence handling, and
          safe testing decisions. The short answers are starting points; strong
          interview answers add a specific authorized-lab example.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {["Interview", "Burp Suite", "VAPT", "110 Q&A", "Quick revision"].map(
            (badge) => (
              <span
                key={badge}
                className="rounded-full border border-orange-300/25 bg-orange-400/10 px-3 py-1 text-sm font-semibold text-orange-100"
              >
                {badge}
              </span>
            ),
          )}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">Theory and purpose</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Burp interviews test whether you understand the HTTP message flow,
              can select the right tool, can distinguish evidence from assumptions,
              and can work inside scope. Memorizing button names without a testing
              method is not enough.
            </p>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">Why it is important</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Clear answers show that you can reproduce a finding, protect test
              data, explain limitations, and communicate with developers and SOC
              analysts instead of merely running tools.
            </p>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">Real-world example</h2>
            <p className="mt-4 leading-7 text-slate-300">
              For an IDOR question, describe capturing an object request in a
              PortSwigger Academy access-control lab, replaying it in Repeater as
              the supplied lower-privilege user, changing one identifier, and
              comparing ownership in the response.
            </p>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">Practical scenario</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300">
              {interviewWorkflow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-xl font-bold text-white">Burp demonstration</h2>
          <div className="mt-5 grid gap-6 lg:grid-cols-2">
            <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-200">
              <code>{`GET /api/orders/101 HTTP/1.1
Host: LAB-ID.web-security-academy.net
Cookie: session=LAB_USER_SESSION
Accept: application/json`}</code>
            </pre>
            <div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-cyan-300/30 bg-slate-900/70 p-5 text-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
                  Screenshot placeholder
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  Repeater baseline and modified lab request side by side, with
                  cookies and identifiers redacted.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              These questions reinforce scoping, baselines, manual validation,
              access-control testing, session handling, OAST, and report-ready
              evidence used in day-to-day VAPT assessments.
            </p>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              The same knowledge helps analysts understand web alerts, reproduce
              suspicious requests in an isolated lab, inspect session indicators,
              and explain HTTP evidence during incident response.
            </p>
          </section>
        </div>

        <section className="mt-8 rounded-2xl border border-orange-300/20 bg-orange-400/5 p-6">
          <h2 className="text-xl font-bold text-white">Practical interview lab</h2>
          <p className="mt-4 leading-7 text-slate-300">
            Pick ten questions at random, demonstrate three in a PortSwigger Web
            Security Academy lab, and create a one-page evidence pack containing
            a redacted request, response, observation, security impact, and safe
            remediation statement.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-3xl font-bold text-white">
            Interview questions and answers
          </h2>
          <div className="mt-6 space-y-4">
            {burpInterviewQuestions.map((item, index) => (
              <section
                key={`${index}-${item.question}`}
                className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"
              >
                <p className="text-sm font-semibold uppercase tracking-wider text-orange-300">
                  Question {index + 1}
                </p>
                <h3 className="mt-2 text-lg font-bold text-white">
                  {item.question}
                </h3>
                <p className="mt-3 leading-7 text-slate-300">{item.answer}</p>
              </section>
            ))}
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">Cheat sheet</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300">
              <li>State purpose, workflow, evidence, limitation, and safety boundary.</li>
              <li>Proxy captures; Repeater validates; Intruder varies; Comparer diffs.</li>
              <li>HTTP history is browser proxy traffic; Logger spans Burp tools.</li>
              <li>Decoded JWT claims are not trusted until the signature is validated.</li>
              <li>OAST interactions prove contact, not automatically full impact.</li>
            </ul>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">Summary</h2>
            <p className="mt-4 leading-7 text-slate-300">
              You have a 110-question revision bank covering every phase of the
              CyberHub Burp module. Practice concise answers, then strengthen each
              one with an authorized lab workflow and the evidence you would save.
            </p>
          </section>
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
