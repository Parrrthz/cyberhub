import Link from "next/link";
import { blueTeamModules } from "./_content";

const supportingPages = [
  { title: "Interview Questions", href: "/roles/blue-team/interview-questions", description: "110 Blue Team questions covering defense, logs, Event IDs, SIEM, hunting, incidents, ATT&CK, detections, hardening, and tools." },
  { title: "Labs", href: "/roles/blue-team/labs", description: "Ten guided investigations using synthetic endpoint, identity, network, email, cloud, SIEM, malware, and hardening evidence." },
];

export default function BlueTeamDashboardPage() {
  return <main className="min-h-screen px-6 py-12"><section className="mx-auto max-w-7xl">
    <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Role learning path</p>
    <h1 className="mt-3 text-4xl font-bold text-white md:text-6xl">Blue Team Learning Dashboard</h1>
    <p className="mt-5 max-w-4xl leading-7 text-slate-300">Build job-ready defensive skills through realistic alerts, sanitized logs, Windows Event IDs, network and endpoint evidence, Active Directory, SIEM, threat hunting, incident response, malware and phishing defense, ATT&CK mapping, detection engineering, hardening, cloud defense, and practical tools.</p>
    <div className="mt-6 flex flex-wrap gap-2">{["Defensive Security", "Monitoring", "Threat Hunting", "Incident Response", "Detection Engineering", "Hardening"].map((badge) => <span key={badge} className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">{badge}</span>)}</div>
    <section className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{blueTeamModules.map((moduleItem) => <Link key={moduleItem.slug} href={`/roles/blue-team/${moduleItem.slug}`} className="group block rounded-2xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:border-emerald-300/50 hover:bg-slate-900/90 hover:shadow-emerald-950/30"><div className="flex items-start justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">{moduleItem.phase}</p><h2 className="mt-3 text-2xl font-bold text-white">{moduleItem.title}</h2></div><span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-300">{moduleItem.level}</span></div><p className="mt-4 line-clamp-4 leading-7 text-slate-300">{moduleItem.description}</p><p className="mt-5 text-sm font-semibold text-emerald-200 transition group-hover:text-emerald-100">Start defense lesson</p></Link>)}{supportingPages.map((page) => <Link key={page.href} href={page.href} className="group block rounded-2xl border border-cyan-300/20 bg-cyan-400/5 p-6 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-cyan-400/10"><p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">Practice and prepare</p><h2 className="mt-3 text-2xl font-bold text-white">{page.title}</h2><p className="mt-4 leading-7 text-slate-300">{page.description}</p><p className="mt-5 text-sm font-semibold text-cyan-200">Open section</p></Link>)}</section>
  </section></main>;
}
