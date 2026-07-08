import Link from "next/link";
import { reportInterviewQuestions } from "../_content";

export default function ReportInterviewQuestionsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Report Writing · Interview preparation</p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">110 Report Writing Interview Questions with Answers</h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">Prepare practical answers about report structure, evidence, severity, CVSS, business impact, remediation, client communication, confidentiality, quality review, and retesting.</p>
        <div className="mt-6 flex flex-wrap gap-2">{["110 Q&A", "VAPT Reports", "Client Communication", "CVSS", "Templates"].map((badge) => <span key={badge} className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">{badge}</span>)}</div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Theory</h2><p className="mt-4 leading-7 text-slate-300">Report-writing interviews test whether you can transform validated evidence into accurate, confidential, audience-appropriate, reproducible, and actionable communication.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Why it is important</h2><p className="mt-4 leading-7 text-slate-300">A strong tester must explain technical risk to engineers, business risk to management, evidence to reviewers, and remediation criteria to retesters without overclaiming.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real-world example</h2><p className="mt-4 leading-7 text-slate-300">For an IDOR question, describe two synthetic users, a one-identifier change, expected 403 versus observed 200, bounded data impact, centralized object authorization, and negative regression tests.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">VAPT relevance</h2><p className="mt-4 leading-7 text-slate-300">These questions cover the deliverable skills that turn testing into decisions, fixes, audit trails, presentations, and measurable retest outcomes.</p></section>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Sample report section</h2><pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-100"><code>{`Finding: WEB-001 Missing Object-Level Authorization
Affected asset: /api/orders/{id}
Expected: User A receives 403 for User B's order.
Observed: User A received one synthetic User B order after changing only the ID.
Impact: Cross-customer order data exposure.
Remediation: Enforce server-side ownership checks and add negative tests.`}</code></pre></section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Common mistakes</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Answering only with definitions and no writing example.</li><li>Confusing CVSS technical severity with business priority.</li><li>Claiming impact beyond validated evidence.</li><li>Ignoring confidentiality, redaction, and point-in-time limitations.</li></ul></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Industry best practices</h2><ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300"><li>State audience, purpose, evidence, and decision required.</li><li>Separate fact, analysis, impact, and recommendation.</li><li>Use stable IDs and reproducible minimum proof.</li><li>Peer-review accuracy, consistency, confidentiality, and actionability.</li></ol></section>
        </div>

        <section className="mt-8 rounded-2xl border border-emerald-300/20 bg-emerald-400/5 p-6"><h2 className="text-xl font-bold text-white">Practical exercise</h2><p className="mt-4 leading-7 text-slate-300">Choose ten random questions, answer each in 60 seconds, then write one executive paragraph, one technical finding, one CVSS rationale, one remediation plan, and one client-presentation response.</p></section>

        <section className="mt-10"><h2 className="text-3xl font-bold text-white">Interview questions and answers</h2><div className="mt-6 space-y-4">{reportInterviewQuestions.map((item, index) => <section key={`${index}-${item.question}`} className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Question {index + 1}</p><h3 className="mt-2 text-lg font-bold text-white">{item.question}</h3><p className="mt-3 leading-7 text-slate-300">{item.answer}</p></section>)}</div></section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Template</h2><pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-100"><code>{`Answer structure:
1. Define the reporting concept.
2. Name the intended audience and decision.
3. Give one synthetic finding example.
4. Explain evidence and confidentiality.
5. State the professional best practice.
6. Name the common mistake to avoid.`}</code></pre></section>
        <div className="mt-8 grid gap-6 lg:grid-cols-2"><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Cheat sheet</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Audience, purpose, fact, evidence, interpretation, impact.</li><li>Severity rationale, business context, remediation, retest.</li><li>Confidentiality, redaction, consistency, ownership, next action.</li><li>Use synthetic examples and bounded claims.</li></ul></section><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Summary</h2><p className="mt-4 leading-7 text-slate-300">You now have 110 questions spanning the complete Report Writing module. Strengthen every answer with a short professional example and a clear quality or confidentiality principle.</p></section></div>

        <Link href="/roles/vapt/report-writing" className="mt-10 inline-flex rounded-xl border border-emerald-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/50 hover:bg-emerald-400/10">Back to Report Writing Dashboard</Link>
      </article>
    </main>
  );
}
