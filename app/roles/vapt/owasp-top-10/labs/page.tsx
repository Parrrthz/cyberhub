import Link from "next/link";
import { owaspLabs } from "../_content";

const labQuestions = [
  { question: "Why is a baseline required before an OWASP lab test?", answer: "It establishes expected behavior and lets the tester attribute a result to one controlled change." },
  { question: "What is minimum proof?", answer: "It is the smallest evidence needed to validate the weakness and impact without accessing unnecessary data, changing unrelated state, or increasing risk." },
  { question: "What should remediation verification include?", answer: "Replay the original proof, test nearby variants, confirm the root cause is fixed, inspect logs, and add regression coverage." },
];

export default function OwaspLabsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">OWASP Top 10 · Hands-on practice</p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">OWASP Top 10 Practical Labs</h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">Eleven guided labs covering access control, SQL injection, XSS, command injection, SSRF, authentication, uploads, CORS, security headers, vulnerable components, and logging review.</p>
        <div className="mt-6 flex flex-wrap gap-2">{["11 Labs", "Academy", "Juice Shop", "Burp Suite", "Safe Evidence"].map((badge) => <span key={badge} className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">{badge}</span>)}</div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Simple explanation</h2><p className="mt-4 leading-7 text-slate-300">Every lab follows a professional loop: scope, synthetic data, valid baseline, one controlled test, complete response and state verification, minimum evidence, cleanup, remediation, and retest.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Why it is important</h2><p className="mt-4 leading-7 text-slate-300">Purpose-built labs turn category knowledge into repeatable testing skill without risking public, customer, production, or third-party systems.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real-world example</h2><p className="mt-4 leading-7 text-slate-300">A consultant validates one cross-tenant order request using approved accounts, stops after read-only proof, preserves redacted evidence, and recommends a centralized ownership check with negative tests.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real-world practical scenario</h2><p className="mt-4 leading-7 text-slate-300">Run Juice Shop or WebGoat locally and use Academy for focused exercises. Keep one Burp project per target, scope exact hosts, use supplied identities, and maintain a structured evidence notebook.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">How to detect</h2><ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300"><li>Map routes, roles, objects, inputs, components, services, and sensitive workflows.</li><li>Capture a valid baseline and define the expected control.</li><li>Test one variation and inspect response, state, and logs.</li><li>Manually validate scanner or dependency findings.</li></ol></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">How to exploit safely in labs</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Use only purpose-built training targets or written authorization.</li><li>Use lab-provided payloads, identities, objects, and request limits.</li><li>Stop after minimum proof and restore changed state.</li><li>Never probe real internal or cloud metadata systems.</li></ul></section>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Burp Suite evidence example</h2><div className="mt-5 grid gap-6 lg:grid-cols-2"><pre className="overflow-x-auto rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-100"><code>{`POST /login HTTP/1.1
Host: LAB-ID.web-security-academy.net
Content-Type: application/x-www-form-urlencoded

username=wiener&password=REDACTED`}</code></pre><pre className="overflow-x-auto rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-100"><code>{`HTTP/1.1 302 Found
Location: /my-account
Set-Cookie: session=REDACTED; Secure; HttpOnly
Cache-Control: no-store`}</code></pre></div></section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Business impact</h2><p className="mt-4 leading-7 text-slate-300">Lab findings model real risks including data exposure, fraud, account takeover, administrative access, command execution, internal network access, supply-chain compromise, and undetected abuse.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Tools used</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Burp Proxy, Repeater, Comparer, Intruder, and Collaborator</li><li>Browser DevTools, curl, and local logs</li><li>npm audit and dependency inventory tools</li><li>Security-header and evidence checklists</li></ul></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">VAPT relevance</h2><p className="mt-4 leading-7 text-slate-300">Labs practice mapping, manual validation, safe proof, evidence, impact analysis, reporting, remediation guidance, cleanup, and retesting.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">SOC relevance</h2><p className="mt-4 leading-7 text-slate-300">Review requests alongside failed login, access denial, process, DNS, dependency, and audit logs to understand what each weakness looks like during detection and response.</p></section>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Burp Suite workflow</h2><ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300"><li>Add only the lab host to scope.</li><li>Capture and label a valid baseline.</li><li>Send the request to Repeater.</li><li>Change one relevant value or payload.</li><li>Compare response and state, preserve redacted evidence, clean up, and document remediation.</li></ol></section>

        <section className="mt-10"><h2 className="text-3xl font-bold text-white">Practical labs</h2><div className="mt-6 grid gap-6 lg:grid-cols-2">{owaspLabs.map((lab, index) => <section key={lab.title} className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><div className="flex items-start justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Lab {index + 1} · {lab.category}</p><h3 className="mt-2 text-2xl font-bold text-white">{lab.title}</h3></div><span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-300">{lab.level}</span></div><p className="mt-4 leading-7 text-slate-300">{lab.objective}</p><p className="mt-4 text-sm font-semibold text-cyan-200">Target: {lab.target}</p><ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300">{lab.workflow.map((step) => <li key={step}>{step}</li>)}</ol><div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/70 p-4"><p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">Evidence</p><p className="mt-2 leading-7 text-slate-300">{lab.evidence}</p></div><div className="mt-4 rounded-xl border border-emerald-300/15 bg-emerald-400/5 p-4"><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Remediation</p><p className="mt-2 leading-7 text-slate-300">{lab.remediation}</p></div></section>)}</div></section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Interview questions and answers</h2><div className="mt-5 space-y-4">{labQuestions.map((item) => <div key={item.question} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"><h3 className="font-semibold text-white">{item.question}</h3><p className="mt-2 leading-7 text-slate-300">{item.answer}</p></div>)}</div></section>
        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Remediation</h2><p className="mt-4 leading-7 text-slate-300">After each lab, identify the responsible trust boundary, apply the root-cause fix, add positive and negative regression tests, improve useful telemetry, replay the original proof, and test nearby variants.</p></section>
        <div className="mt-8 grid gap-6 lg:grid-cols-2"><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Cheat sheet</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Scope, baseline, expected control, one change, response, state, logs.</li><li>Minimum proof, redaction, cleanup, impact, remediation, retest.</li><li>Coordinate automated, destructive, upload, brute-force, OAST, and high-volume testing.</li><li>Use Academy and local OWASP training applications.</li></ul></section><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Summary</h2><p className="mt-4 leading-7 text-slate-300">The eleven labs cover high-value OWASP workflows while reinforcing safe scope, clean evidence, business context, SOC visibility, root-cause remediation, and retesting.</p></section></div>

        <Link href="/roles/vapt/owasp-top-10" className="mt-10 inline-flex rounded-xl border border-emerald-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/50 hover:bg-emerald-400/10">Back to OWASP Top 10 Dashboard</Link>
      </article>
    </main>
  );
}
