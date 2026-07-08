import Link from "next/link";
import { owaspInterviewQuestions } from "../_content";

const detectSteps = [
  "State the asset, actor, trust boundary, and expected security control.",
  "Name the relevant request, response, server-side state, log, or code evidence.",
  "Explain a one-variable test using an authorized lab.",
  "Separate technical proof, business impact, root cause, and remediation.",
];

export default function OwaspInterviewQuestionsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">OWASP Top 10 · Interview preparation</p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">110 OWASP Top 10 Interview Questions with Answers</h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">Prepare concise, practical answers covering the requested OWASP Top 10:2021 categories, testing methodology, evidence, business impact, monitoring, and remediation.</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {["110 Q&A", "OWASP", "VAPT", "SOC", "Practical answers"].map((badge) => <span key={badge} className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">{badge}</span>)}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Simple explanation</h2><p className="mt-4 leading-7 text-slate-300">Strong OWASP interview answers describe the weakness, affected trust boundary, safe validation method, evidence, impact, detection opportunity, and root-cause fix rather than reciting only a category definition.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Why it is important</h2><p className="mt-4 leading-7 text-slate-300">Interviewers need evidence that you can reason about a real application, work inside scope, avoid overclaiming scanner results, and communicate with both engineering and security operations.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real-world example</h2><p className="mt-4 leading-7 text-slate-300">For broken access control, explain a two-user IDOR test: capture User A&apos;s valid request, change only the supplied lab object ID, verify ownership in the response, stop after one proof, and recommend server-side object authorization.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real-world practical scenario</h2><p className="mt-4 leading-7 text-slate-300">Choose ten questions, answer each in one minute, then demonstrate three in PortSwigger Academy or local Juice Shop. Keep a redacted request, response, expected result, actual result, and remediation note.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">How to detect</h2><ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300">{detectSteps.map((step) => <li key={step}>{step}</li>)}</ol></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">How to exploit safely in labs</h2><p className="mt-4 leading-7 text-slate-300">Use Academy, local Juice Shop or WebGoat, supplied identities, synthetic data, one controlled change, and minimum proof. Coordinate automation, brute force, uploads, OAST, and destructive actions before testing.</p></section>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">Burp Suite evidence example</h2>
          <div className="mt-5 grid gap-6 lg:grid-cols-2">
            <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-100"><code>{`GET /api/orders/102 HTTP/1.1
Host: lab.example.test
Cookie: session=USER_A_REDACTED
Accept: application/json`}</code></pre>
            <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-100"><code>{`HTTP/1.1 403 Forbidden
Content-Type: application/json
Cache-Control: no-store

{"error":"object_access_denied"}`}</code></pre>
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Business impact</h2><p className="mt-4 leading-7 text-slate-300">OWASP risks can lead to data exposure, account takeover, fraud, administrative compromise, server execution, supply-chain impact, internal network access, and delayed incident detection.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Tools used</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Burp Proxy, Repeater, Comparer, and Collaborator</li><li>Browser DevTools and curl</li><li>Dependency and TLS scanners in authorized environments</li><li>Threat models, logs, SIEM, and evidence templates</li></ul></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">VAPT relevance</h2><p className="mt-4 leading-7 text-slate-300">The bank practices category recognition, hypothesis design, manual validation, safe proof, severity reasoning, reporting, remediation, and retesting.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">SOC relevance</h2><p className="mt-4 leading-7 text-slate-300">Questions connect application weaknesses to failed logins, access denials, payload patterns, process execution, DNS callbacks, dependency exposure, and missing telemetry.</p></section>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Burp Suite workflow</h2><ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300"><li>Scope the exact lab host.</li><li>Capture and label a valid baseline.</li><li>Send it to Repeater.</li><li>Change one relevant control input.</li><li>Compare response and state, preserve redacted evidence, and restore the lab.</li></ol></section>
        <section className="mt-8 rounded-2xl border border-emerald-300/20 bg-emerald-400/5 p-6"><h2 className="text-xl font-bold text-white">Practical lab</h2><p className="mt-4 leading-7 text-slate-300">Demonstrate one A01, A03, A05, A07, and A10 question in purpose-built labs. For each, write expected control, smallest safe proof, business impact, one SOC signal, and root-cause remediation.</p></section>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">Interview questions and answers</h2>
          <div className="mt-6 space-y-4">
            {owaspInterviewQuestions.map((item, index) => (
              <section key={`${index}-${item.question}`} className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Question {index + 1}</p>
                <h3 className="mt-2 text-lg font-bold text-white">{item.question}</h3>
                <p className="mt-3 leading-7 text-slate-300">{item.answer}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Remediation</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Fix the root cause at the responsible trust boundary.</li><li>Use deny-by-default controls, safe APIs, secure defaults, and maintained components.</li><li>Add negative regression tests and useful security telemetry.</li><li>Retest the original proof and nearby variants.</li></ul></section>
        <div className="mt-8 grid gap-6 lg:grid-cols-2"><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Cheat sheet</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Definition, trust boundary, detection, safe proof, evidence.</li><li>Business impact, SOC visibility, root cause, remediation, retest.</li><li>Change one variable and validate persistent state.</li><li>Never expose real secrets or collect unnecessary data.</li></ul></section><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Summary</h2><p className="mt-4 leading-7 text-slate-300">You have 110 practical questions covering all module phases. Pair every short answer with a safe lab workflow, evidence requirement, impact statement, detection idea, and remediation.</p></section></div>

        <Link href="/roles/vapt/owasp-top-10" className="mt-10 inline-flex rounded-xl border border-emerald-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/50 hover:bg-emerald-400/10">Back to OWASP Top 10 Dashboard</Link>
      </article>
    </main>
  );
}
