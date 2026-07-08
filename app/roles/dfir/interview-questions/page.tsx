import Link from "next/link";
import { dfirInterviewQuestions } from "../_content";

const workflow = [
  "Confirm authority, incident objective, evidence source, scope, and time window.",
  "Explain acquisition order, integrity verification, original-versus-working-copy handling, and expected changes.",
  "Name the artifacts, tools, commands, and independent sources used to test the hypothesis.",
  "Conclude with supported findings, alternative explanations, limitations, confidence, and response relevance.",
];

export default function DfirInterviewQuestionsPage() {
  return (
    <main className="min-h-screen px-6 py-12"><article className="mx-auto max-w-7xl">
      <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">DFIR · Interview preparation</p>
      <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">110 DFIR Interview Questions with Answers</h1>
      <p className="mt-5 max-w-4xl leading-7 text-slate-300">Prepare practical answers about incident response, digital evidence, acquisition, disk and memory examination, operating-system artifacts, PCAPs, malware and email triage, timelines, enterprise scoping, tools, and chain of custody.</p>
      <div className="mt-6 flex flex-wrap gap-2">{["110 Q&A", "Digital Evidence", "Incident Response", "Forensics", "Chain of Custody"].map((badge) => <span key={badge} className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">{badge}</span>)}</div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2"><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Theory</h2><p className="mt-4 leading-7 text-slate-300">DFIR interviews test evidence reasoning, not tool memorization. Strong answers explain authority, preservation, artifact semantics, corroboration, limitations, and how findings support incident decisions.</p></section><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Why it is important</h2><p className="mt-4 leading-7 text-slate-300">Investigators must act quickly without undermining evidence or recovery. Interview scenarios reveal whether you can balance volatility, business impact, integrity, scope, and confidence.</p></section><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real-world example</h2><p className="mt-4 leading-7 text-slate-300">For suspicious PowerShell, explain how memory, Event 4688, PowerShell 4104, Prefetch, network, email, and EDR evidence corroborate execution while each source retains different limitations.</p></section><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real investigation scenario</h2><p className="mt-4 leading-7 text-slate-300">A ransomware alert affects three file servers. Explain declaration, volatile evidence, identity and SMB scope, backup protection, containment, disk and log preservation, eradication criteria, and phased recovery.</p></section></div>

      <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Evidence example</h2><pre className="mt-5 overflow-x-auto rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-100"><code>{`Case: IR-2026-051
Evidence: FIN-WS17_20260627.raw
Collected: 2026-06-27T09:12:41Z
Tool: Approved RAM collector vX.Y
SHA-256: LAB_MEMORY_HASH
Finding: WINWORD.EXE -> powershell.exe; connection to 198.51.100.23:443
Corroboration: Event 4688, PowerShell 4104, EDR network event
Limitation: Memory acquired 18 minutes after host isolation`}</code></pre></section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2"><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Commands</h2><div className="mt-4 space-y-3">{["sha256sum evidence.img", "python3 vol.py -f memory.raw windows.pstree", "mmls evidence.E01", "fls -r -o 2048 evidence.E01", "tshark -r traffic.pcapng -q -z conv,tcp"].map((command) => <code key={command} className="block overflow-x-auto rounded-lg border border-slate-800 bg-black/60 p-3 text-sm text-cyan-200">{command}</code>)}</div></section><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Tools used</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Volatility 3 and approved memory collectors</li><li>Autopsy, FTK Imager, KAPE, and Sleuth Kit</li><li>Wireshark, Zeek, and timeline tooling</li><li>Velociraptor, EDR, SIEM, and evidence systems</li></ul></section></div>

      <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Investigation workflow</h2><ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300">{workflow.map((step) => <li key={step}>{step}</li>)}</ol></section>
      <section className="mt-8 grid gap-5 md:grid-cols-2"><div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-cyan-300/30 bg-slate-900/70 p-5 text-center"><div><p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">Screenshot placeholder</p><p className="mt-2 text-sm text-slate-400">Acquisition, hash verification, and evidence context.</p></div></div><div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-cyan-300/30 bg-slate-900/70 p-5 text-center"><div><p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">Screenshot placeholder</p><p className="mt-2 text-sm text-slate-400">Artifact correlation, timeline, and conclusion.</p></div></div></section>
      <section className="mt-8 rounded-2xl border border-emerald-300/20 bg-emerald-400/5 p-6"><h2 className="text-xl font-bold text-white">Practical lab</h2><p className="mt-4 leading-7 text-slate-300">Answer ten random questions, then demonstrate three with synthetic evidence: verify and inspect a disk image, build a Volatility 3 process tree, and correlate EVTX plus PCAP evidence into one timeline.</p></section>

      <section className="mt-10"><h2 className="text-3xl font-bold text-white">Interview questions and answers</h2><div className="mt-6 space-y-4">{dfirInterviewQuestions.map((item, index) => <section key={`${index}-${item.question}`} className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Question {index + 1}</p><h3 className="mt-2 text-lg font-bold text-white">{item.question}</h3><p className="mt-3 leading-7 text-slate-300">{item.answer}</p></section>)}</div></section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2"><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Cheat sheet</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Authority, objective, scope, source, volatility, acquisition.</li><li>Tool and version, settings, time, destination, hash, transfer.</li><li>Artifact semantics, corroboration, timeline, alternative, limitation.</li><li>Finding, confidence, impact, response relevance, next action.</li></ul></section><section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Summary</h2><p className="mt-4 leading-7 text-slate-300">You now have 110 DFIR interview questions across the full learning path. Ground every answer in evidence integrity, artifact behavior, independent corroboration, operational context, and defensible limitations.</p></section></div>
      <Link href="/roles/dfir" className="mt-10 inline-flex rounded-xl border border-emerald-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/50 hover:bg-emerald-400/10">Back to DFIR Dashboard</Link>
    </article></main>
  );
}
