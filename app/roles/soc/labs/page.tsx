import Link from "next/link";
import { socLabs } from "../_content";

const labQuestions = [
  { question: "What should every SOC lab deliverable contain?", answer: "Include alert summary, data sources, normalized timeline, observations, hypotheses, scope, disposition, confidence, evidence gaps, ATT&CK mapping where relevant, and next action." },
  { question: "Why are synthetic logs used in these labs?", answer: "They preserve privacy and safety while retaining realistic fields, event relationships, and investigation decisions." },
  { question: "When should an alert be escalated?", answer: "Escalate when validated behavior, potential impact, privileged scope, active compromise, containment need, policy threshold, or unresolved high-risk uncertainty exceeds Tier 1 authority." },
];

export default function SocLabsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">SOC Analyst · Hands-on investigations</p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">SOC Analyst Practical Labs</h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">Eleven structured labs covering Windows events, failed logins, brute force, malware, phishing, SIEM triage, DNS, incident response, Splunk, Wazuh, and threat hunting.</p>
        <div className="mt-6 flex flex-wrap gap-2">{["11 Labs", "Synthetic Logs", "SIEM", "EDR", "Investigation Notes"].map((badge) => <span key={badge} className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">{badge}</span>)}</div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Theory</h2><p className="mt-4 leading-7 text-slate-300">SOC investigations are evidence-driven decisions under time pressure. Each lab starts with an alert or hypothesis, validates source quality, builds entity context and timeline, tests alternatives, scopes activity, and ends with a disposition.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Why it is important</h2><p className="mt-4 leading-7 text-slate-300">Hands-on work builds the pattern recognition, query fluency, documentation discipline, and escalation judgment required for a SOC role.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real-world example</h2><p className="mt-4 leading-7 text-slate-300">An analyst correlates Event 4688, PowerShell 4104, EDR network activity, email delivery, and identity sign-ins to validate phishing-led execution and scope the incident beyond the first host.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real SOC scenario</h2><p className="mt-4 leading-7 text-slate-300">A high-severity alert arrives on a business-critical endpoint. You must validate confidence, understand user intent, preserve evidence, determine peer prevalence, and recommend containment without unnecessary disruption.</p></section>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Investigation workflow</h2><ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300"><li>Validate alert, rule, source health, entity, and time.</li><li>Establish baseline and collect relevant raw events.</li><li>Build timeline and pivot across user, host, process, network, and indicator.</li><li>Test malicious and benign hypotheses and define scope.</li><li>Document disposition, confidence, evidence gaps, escalation, and next owner.</li></ol></section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2"><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Commands</h2><div className="mt-4 space-y-3">{["Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624,4625,4688}", "journalctl --since '-2 hours'", "ss -tpna", "dig suspicious.example A", "Get-FileHash C:\\Lab\\sample.bin -Algorithm SHA256"].map((command) => <code key={command} className="block overflow-x-auto rounded-lg border border-slate-800 bg-black/60 p-3 text-sm text-cyan-200">{command}</code>)}</div></section><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Tools used</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Splunk, Sentinel, Wazuh, or Elastic</li><li>EDR/XDR and identity platforms</li><li>Email, DNS, proxy, VPN, and firewall logs</li><li>Wireshark, threat intelligence, and ATT&CK Navigator</li></ul></section></div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Detection logic</h2><pre className="mt-5 overflow-x-auto rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-100"><code>{`SecurityEvent
| where EventID == 4625
| summarize Failures=count(), First=min(TimeGenerated), Last=max(TimeGenerated)
    by Account, IpAddress, Computer
| where Failures >= 10
| order by Failures desc`}</code></pre></section>

        <section className="mt-10"><h2 className="text-3xl font-bold text-white">Practical labs</h2><div className="mt-6 grid gap-6 lg:grid-cols-2">{socLabs.map((lab, index) => <section key={lab.title} className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><div className="flex items-start justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Lab {index + 1}</p><h3 className="mt-2 text-2xl font-bold text-white">{lab.title}</h3></div><span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-300">{lab.level}</span></div><p className="mt-4 leading-7 text-slate-300">{lab.objective}</p><div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/70 p-4"><p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">Data provided</p><ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300">{lab.data.map((item) => <li key={item}>{item}</li>)}</ul></div><ol className="mt-5 list-decimal space-y-2 pl-5 leading-7 text-slate-300">{lab.workflow.map((step) => <li key={step}>{step}</li>)}</ol><div className="mt-5 rounded-xl border border-emerald-300/15 bg-emerald-400/5 p-4"><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Deliverable</p><p className="mt-2 leading-7 text-slate-300">{lab.deliverable}</p></div></section>)}</div></section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Interview questions and answers</h2><div className="mt-5 space-y-4">{labQuestions.map((item) => <div key={item.question} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"><h3 className="font-semibold text-white">{item.question}</h3><p className="mt-2 leading-7 text-slate-300">{item.answer}</p></div>)}</div></section>
        <div className="mt-8 grid gap-6 lg:grid-cols-2"><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Cheat sheet</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Validate source health before trusting absence or presence.</li><li>Normalize timestamps and use multiple stable pivot fields.</li><li>Separate observed, inferred, unknown, and recommended.</li><li>Preserve evidence and record every response action.</li></ul></section><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Summary</h2><p className="mt-4 leading-7 text-slate-300">The eleven labs build a practical SOC portfolio across triage, logs, detections, investigations, response, and hunting. Keep every deliverable evidence-based, concise, and operationally useful.</p></section></div>
        <Link href="/roles/soc" className="mt-10 inline-flex rounded-xl border border-emerald-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/50 hover:bg-emerald-400/10">Back to SOC Dashboard</Link>
      </article>
    </main>
  );
}
