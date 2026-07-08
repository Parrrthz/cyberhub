import Link from "next/link";
import { ArchitecturePlaceholder, CodeBlock, ListBlock, SectionCard } from "../_components";
import { cloudLabs } from "../_content";

const labQuestions = [
  { question: "Why should cloud labs use a separate sandbox?", answer: "A dedicated sandbox limits business and data impact, supports controlled permissions and budgets, keeps evidence synthetic, and allows cleanup without touching production." },
  { question: "Why begin with read-only discovery?", answer: "Read-only discovery establishes actual inventory, identity, policy, exposure, and logs before a change alters evidence or availability." },
  { question: "What makes a cloud lab deliverable job-ready?", answer: "It connects authorized scope, architecture, effective configuration, audit evidence, business impact, prioritized remediation, validation, rollback, and remaining risk." },
];

export default function CloudLabsPage() {
  return (
    <main className="min-h-screen px-6 py-12"><article className="mx-auto max-w-7xl">
      <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Cloud Security · Hands-on practice</p>
      <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">Cloud Security Practical Labs</h1>
      <p className="mt-5 max-w-4xl leading-7 text-slate-300">Ten safe, portfolio-ready exercises covering IAM, storage, network rules, logging, secrets, Docker, Kubernetes, incident response, multi-cloud posture, and API gateways.</p>
      <div className="mt-6 flex flex-wrap gap-2">{["10 Labs", "Sandbox Only", "AWS", "Azure", "Google Cloud", "Detection and Response"].map((badge) => <span key={badge} className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">{badge}</span>)}</div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <SectionCard title="Theory">A cloud lab should start with authorization, isolated accounts or local emulators, synthetic data, least-privilege student roles, budget controls, and a cleanup plan. The exercise should preserve evidence and test both prevention and detection.</SectionCard>
        <SectionCard title="Why it is important">Misconfiguration scanners can produce long lists without context. Labs teach you to prove effective access, connect weaknesses into attack paths, understand logs, estimate impact, and validate a fix without creating production risk.</SectionCard>
        <SectionCard title="Real-world example">A bucket finding becomes useful only after you identify the data owner, intended principals, identity and resource policies, public-access settings, data events, encryption, retention, backup, and exact remediation test.</SectionCard>
        <SectionCard title="Real cloud scenario">A service-account key appears in a repository. The response lab preserves commit and audit evidence, disables the credential, scopes its API use, hunts persistence, rotates dependencies, and migrates the workload to federation.</SectionCard>
      </div>

      <section className="mt-8"><ArchitecturePlaceholder nodes={["Isolated training organization", "Least-privilege student identity", "Synthetic workload and data", "Central audit logs", "Detection and case notes", "Cleanup and cost verification"]} caption="Recommended lab boundary. Never import production data, credentials, domains, images, policies, or customer identifiers into a training environment." /></section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <SectionCard title="Commands"><div className="space-y-3">{["aws sts get-caller-identity", "az account show --output table", "gcloud config list account project", "kubectl config current-context", "docker image inspect LAB_IMAGE"].map((command) => <code key={command} className="block overflow-x-auto rounded-lg border border-slate-800 bg-black/60 p-3 text-sm text-cyan-200">{command}</code>)}</div></SectionCard>
        <SectionCard title="Tools used"><ListBlock items={["Provider free-tier or training sandbox", "Local Docker and Kubernetes lab", "Read-only provider CLIs", "Cloud audit logs and SIEM", "Diagram, report, and evidence templates"]} /></SectionCard>
      </div>

      <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Lab evidence template</h2><div className="mt-5"><CodeBlock label="Assessment record" lines={["Lab: IAM Least-Privilege Review", "Scope: training account / synthetic resources only", "Principal: lab-auditor (read-only)", "Observed: wildcard role plus pass-role path", "Evidence: policy export and sanitized audit event IDs", "Impact: possible workload-role privilege escalation", "Fix: scoped actions/resources plus trust conditions", "Validation: allowed and denied test matrix", "Cleanup: resources removed; budget and logs checked"]} /></div></section>

      <section className="mt-10"><h2 className="text-3xl font-bold text-white">Practical labs</h2><div className="mt-6 grid gap-6 lg:grid-cols-2">{cloudLabs.map((lab, index) => <section key={lab.title} className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><div className="flex items-start justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Lab {index + 1}</p><h3 className="mt-2 text-2xl font-bold text-white">{lab.title}</h3></div><span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-300">{lab.level}</span></div><p className="mt-4 leading-7 text-slate-300">{lab.objective}</p><div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/70 p-4"><p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">Evidence provided</p><ListBlock items={lab.evidence} /></div><ol className="mt-5 list-decimal space-y-2 pl-5 leading-7 text-slate-300">{lab.workflow.map((step) => <li key={step}>{step}</li>)}</ol><div className="mt-5 rounded-xl border border-emerald-300/15 bg-emerald-400/5 p-4"><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Deliverable</p><p className="mt-2 leading-7 text-slate-300">{lab.deliverable}</p></div></section>)}</div></section>

      <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Interview questions and answers</h2><div className="mt-5 space-y-4">{labQuestions.map((item) => <div key={item.question} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"><h3 className="font-semibold text-white">{item.question}</h3><p className="mt-2 leading-7 text-slate-300">{item.answer}</p></div>)}</div></section>
      <div className="mt-8 grid gap-6 lg:grid-cols-2"><SectionCard title="Cheat sheet"><ListBlock items={["Separate sandbox and synthetic data", "Least-privilege student role", "Budget alert and cleanup plan", "Read-only inventory before changes", "Effective access and audit evidence", "Impact, remediation, validation, rollback"]} /></SectionCard><SectionCard title="Summary">These ten labs turn cloud definitions into job-ready evidence, diagrams, findings, detections, response timelines, and remediation plans across provider and cloud-native technologies.</SectionCard></div>
      <Link href="/roles/cloud-security" className="mt-10 inline-flex rounded-xl border border-emerald-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/50 hover:bg-emerald-400/10">Back to Cloud Security Dashboard</Link>
    </article></main>
  );
}
