import Link from "next/link";
import { reportLabs } from "../_content";

const labQuestions = [
  { question: "What makes a report lab portfolio-ready?", answer: "It uses synthetic data, clear scope, stable finding IDs, reproducible evidence, bounded impact, actionable remediation, clean formatting, and a documented review process." },
  { question: "Why should report artifacts be cross-checked?", answer: "The PDF, findings tracker, evidence pack, presentation, and retest notes must agree on titles, IDs, severity, status, scope, and ownership." },
  { question: "What is a final release review?", answer: "It is a controlled check for accuracy, placeholders, secrets, metadata, links, navigation, version, recipients, encryption, and approval before delivery." },
];

export default function ReportWritingLabsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Report Writing · Portfolio practice</p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">Report Writing Practical Labs</h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">Six structured exercises that progress from an executive summary and individual findings to CVSS rationale, a complete mini-report, and a synchronized final delivery package.</p>
        <div className="mt-6 flex flex-wrap gap-2">{["6 Labs", "Executive Writing", "Findings", "CVSS v4.0", "Final Report"].map((badge) => <span key={badge} className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">{badge}</span>)}</div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Theory</h2><p className="mt-4 leading-7 text-slate-300">Professional report writing improves through repeated drafting, evidence review, audience testing, peer feedback, revision, and controlled release rather than filling a template once.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Why it is important</h2><p className="mt-4 leading-7 text-slate-300">These labs produce concrete portfolio artifacts while teaching accuracy, business language, technical reproducibility, risk rationale, remediation, confidentiality, and presentation.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real-world example</h2><p className="mt-4 leading-7 text-slate-300">A tester delivers an encrypted report, synchronized tracker, sanitized evidence pack, management readout, and retest plan. Every finding ID, severity, status, and owner matches across artifacts.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">VAPT relevance</h2><p className="mt-4 leading-7 text-slate-300">Labs build the final-stage skills required to convert technical testing into client decisions, developer fixes, governance records, and measurable retest outcomes.</p></section>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Sample report section</h2><pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-100"><code>{`Executive priority:
Remediate WEB-001 within the agreed High-risk timeline.
The finding permits cross-customer access to synthetic order data because ownership is not validated server-side.
The Application Team should implement centralized object authorization, add negative role and ownership tests, and schedule a focused retest.`}</code></pre></section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Common mistakes</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Using real client data in portfolio work.</li><li>Leaving placeholders or inconsistent IDs in final artifacts.</li><li>Writing remediation that blocks only the demonstrated payload.</li><li>Skipping peer review and PDF export checks.</li></ul></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Industry best practices</h2><ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300"><li>Use only synthetic or explicitly approved sanitized evidence.</li><li>Separate executive narrative from technical finding detail.</li><li>Maintain stable IDs and synchronized artifacts.</li><li>Run accuracy, confidentiality, and release checklists.</li></ol></section>
        </div>

        <section className="mt-10"><h2 className="text-3xl font-bold text-white">Practical exercises</h2><div className="mt-6 grid gap-6 lg:grid-cols-2">{reportLabs.map((lab, index) => <section key={lab.title} className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><div className="flex items-start justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Lab {index + 1}</p><h3 className="mt-2 text-2xl font-bold text-white">{lab.title}</h3></div><span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-300">{lab.level}</span></div><p className="mt-4 leading-7 text-slate-300">{lab.objective}</p><div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/70 p-4"><p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">Inputs</p><ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300">{lab.inputs.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="mt-4 rounded-xl border border-emerald-300/15 bg-emerald-400/5 p-4"><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Deliverable</p><p className="mt-2 leading-7 text-slate-300">{lab.deliverable}</p></div><div className="mt-4"><p className="font-semibold text-white">Review checklist</p><ul className="mt-2 list-disc space-y-2 pl-5 text-slate-300">{lab.reviewChecklist.map((item) => <li key={item}>{item}</li>)}</ul></div></section>)}</div></section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Interview questions and answers</h2><div className="mt-5 space-y-4">{labQuestions.map((item) => <div key={item.question} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"><h3 className="font-semibold text-white">{item.question}</h3><p className="mt-2 leading-7 text-slate-300">{item.answer}</p></div>)}</div></section>
        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Template</h2><pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-100"><code>{`Lab review record:
Artifact: [Name and version]
Author/reviewer: [Roles]
Accuracy: [Pass/issues]
Evidence and redaction: [Pass/issues]
Risk and impact rationale: [Pass/issues]
Remediation actionability: [Pass/issues]
Cross-artifact consistency: [Pass/issues]
Release status: [Draft/Approved]`}</code></pre></section>
        <div className="mt-8 grid gap-6 lg:grid-cols-2"><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Cheat sheet</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Synthetic evidence, stable IDs, bounded claims.</li><li>Executive decision plus technical reproduction.</li><li>Risk rationale, root-cause fix, owner, and retest.</li><li>Peer review, metadata check, encryption, controlled delivery.</li></ul></section><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Summary</h2><p className="mt-4 leading-7 text-slate-300">Complete these six labs in order to build a professional synthetic reporting portfolio that demonstrates technical accuracy, business communication, safe evidence, and disciplined delivery.</p></section></div>

        <Link href="/roles/vapt/report-writing" className="mt-10 inline-flex rounded-xl border border-emerald-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/50 hover:bg-emerald-400/10">Back to Report Writing Dashboard</Link>
      </article>
    </main>
  );
}
