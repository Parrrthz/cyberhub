import Link from "next/link";
import { socInterviewQuestions } from "../_content";

const workflow = [
  "Restate the alert, affected entity, time window, and detection logic.",
  "Identify the minimum telemetry needed to validate or reject the hypothesis.",
  "Build a timeline and explain two useful pivots and one benign alternative.",
  "Conclude with disposition, confidence, evidence gaps, escalation criteria, and next action.",
];

export default function SocInterviewQuestionsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">SOC Analyst · Interview preparation</p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">110 SOC Analyst Interview Questions with Answers</h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">Practice concise blue-team answers spanning alert triage, network and host telemetry, Active Directory, SIEM, incident response, hunting, intelligence, ATT&CK, EDR, email, malware, phishing, and detection engineering.</p>
        <div className="mt-6 flex flex-wrap gap-2">{["110 Q&A", "SOC", "SIEM", "Incident Triage", "Blue Team"].map((badge) => <span key={badge} className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">{badge}</span>)}</div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Theory</h2><p className="mt-4 leading-7 text-slate-300">SOC interviews test how you reason under incomplete information. Strong answers separate facts from hypotheses, use telemetry deliberately, consider benign explanations, and end with a defensible operational decision.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Why it is important</h2><p className="mt-4 leading-7 text-slate-300">Analysts must make timely decisions without overstating evidence. Interview scenarios reveal whether you understand source quality, entity context, scoping, escalation, containment, and communication.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real-world example</h2><p className="mt-4 leading-7 text-slate-300">For a 4625 brute-force alert, explain how you count failures, identify target accounts and source IPs, look for 4624 success, validate MFA and device history, search peer accounts, and escalate when success or privilege raises risk.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real SOC scenario</h2><p className="mt-4 leading-7 text-slate-300">A finance user receives a phish, Word spawns PowerShell, and the host contacts a rare domain. Explain initial triage, process and email pivots, identity scope, containment decision, ATT&CK mapping, and incident handoff.</p></section>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Investigation workflow</h2><ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300">{workflow.map((step) => <li key={step}>{step}</li>)}</ol></section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Commands</h2><div className="mt-4 space-y-3">{["Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624,4625,4688}", "index=windows EventCode IN (4624,4625,4688) | sort _time", "SecurityEvent | where EventID in (4624, 4625, 4688)", "ss -tpna", "dig suspicious.example A"].map((command) => <code key={command} className="block overflow-x-auto rounded-lg border border-slate-800 bg-black/60 p-3 text-sm text-cyan-200">{command}</code>)}</div></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Tools used</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>SIEM and case management</li><li>EDR or XDR</li><li>Email, identity, DNS, proxy, VPN, and firewall consoles</li><li>Wireshark, threat intelligence, and ATT&CK Navigator</li></ul></section>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Detection logic</h2><pre className="mt-5 overflow-x-auto rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-100"><code>{`index=auth (EventCode=4625 OR EventCode=4624)
| bin _time span=10m
| stats count(eval(EventCode=4625)) as failures
        count(eval(EventCode=4624)) as successes
        values(host) as hosts by _time, user, src_ip
| where failures >= 10 OR (failures >= 5 AND successes > 0)`}</code></pre></section>

        <section className="mt-8 grid gap-5 md:grid-cols-2"><div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-cyan-300/30 bg-slate-900/70 p-5 text-center"><div><p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">Screenshot placeholder</p><p className="mt-2 text-sm text-slate-400">Alert, rule logic, and raw event fields.</p></div></div><div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-cyan-300/30 bg-slate-900/70 p-5 text-center"><div><p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">Screenshot placeholder</p><p className="mt-2 text-sm text-slate-400">Entity timeline, pivots, and final disposition.</p></div></div></section>

        <section className="mt-8 rounded-2xl border border-emerald-300/20 bg-emerald-400/5 p-6"><h2 className="text-xl font-bold text-white">Practical lab</h2><p className="mt-4 leading-7 text-slate-300">Choose ten random questions and answer each in one minute. Demonstrate three with synthetic logs: a failed-login timeline, an Office-to-PowerShell process tree, and a phishing campaign scope investigation.</p></section>

        <section className="mt-10"><h2 className="text-3xl font-bold text-white">Interview questions and answers</h2><div className="mt-6 space-y-4">{socInterviewQuestions.map((item, index) => <section key={`${index}-${item.question}`} className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Question {index + 1}</p><h3 className="mt-2 text-lg font-bold text-white">{item.question}</h3><p className="mt-3 leading-7 text-slate-300">{item.answer}</p></section>)}</div></section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2"><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Cheat sheet</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Alert, entity, baseline, timeline, pivot, scope.</li><li>Observed fact, hypothesis, alternative, confidence, gap.</li><li>Disposition, escalation, containment, owner, next action.</li><li>Never treat one IOC, score, or alert title as a verdict.</li></ul></section><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Summary</h2><p className="mt-4 leading-7 text-slate-300">You now have 110 SOC interview questions covering the complete CyberHub learning path. Anchor every answer in telemetry, timeline, context, competing hypotheses, and an operational decision.</p></section></div>
        <Link href="/roles/soc" className="mt-10 inline-flex rounded-xl border border-emerald-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/50 hover:bg-emerald-400/10">Back to SOC Dashboard</Link>
      </article>
    </main>
  );
}
