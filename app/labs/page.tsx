import Link from "next/link";

const roleLabs = [
  { title: "VAPT Labs", href: "/roles/vapt/networking/labs", description: "Practice reconnaissance, scanning, packet analysis, web testing, APIs, and reporting.", topics: ["Nmap", "Burp Suite", "OWASP"] },
  { title: "SOC Labs", href: "/roles/soc/labs", description: "Investigate alerts, analyze logs, build timelines, and make escalation decisions.", topics: ["SIEM", "Triage", "Detection"] },
  { title: "DFIR Labs", href: "/roles/dfir/labs", description: "Collect and analyze disk, memory, network, email, and timeline evidence.", topics: ["Evidence", "Memory", "Timeline"] },
  { title: "Cloud Labs", href: "/roles/cloud-security/labs", description: "Review IAM, storage exposure, cloud logging, containers, and security posture.", topics: ["IAM", "AWS", "Containers"] },
  { title: "Blue Team Labs", href: "/roles/blue-team/labs", description: "Hunt threats, tune detections, harden systems, and respond to suspicious activity.", topics: ["Hunting", "EDR", "Hardening"] },
  { title: "Red Team Labs", href: "/roles/red-team/labs", description: "Follow authorized attack paths from reconnaissance through reporting and purple-team handoff.", topics: ["Recon", "AD", "OPSEC"] },
];

const labLevels = [
  { level: "Beginner", title: "Observe and explain", description: "Capture traffic, inspect logs, run safe commands, and explain each result clearly.", examples: "DNS capture, basic port scan, Linux permissions" },
  { level: "Intermediate", title: "Test and investigate", description: "Combine tools with a repeatable workflow and document evidence-backed conclusions.", examples: "IDOR test, alert triage, cloud IAM review" },
  { level: "Advanced", title: "Build complete scenarios", description: "Work through multi-step attack, detection, response, and reporting exercises.", examples: "Attack chain, forensic timeline, detection engineering" },
];

export default function LabsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <div className="border-b border-emerald-300/10 pb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Hands-on practice hub</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold text-white md:text-5xl">Practice cybersecurity through structured, legal lab workflows</h1>
          <p className="mt-5 max-w-3xl leading-7 text-slate-300">Choose a role lab, work only in authorized environments, record evidence, and connect each observation to security impact.</p>
          <Link href="/search?q=lab" className="mt-6 inline-flex rounded-lg border border-emerald-300/35 bg-emerald-400/15 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/60">Search all labs</Link>
        </div>

        <section className="py-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Role workspaces</p>
          <h2 className="mt-2 text-2xl font-bold text-white">Labs by cybersecurity role</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {roleLabs.map((lab) => (
              <Link key={lab.title} href={lab.href} className="group rounded-xl border border-slate-800 bg-slate-950/75 p-6 shadow-lg shadow-black/15 transition hover:border-emerald-300/35 hover:bg-emerald-400/5">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">Practical track</p>
                <h3 className="mt-3 text-xl font-bold text-white group-hover:text-emerald-100">{lab.title}</h3>
                <p className="mt-3 leading-6 text-slate-400">{lab.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">{lab.topics.map((topic) => <span key={topic} className="rounded-full border border-slate-700 px-2.5 py-1 text-xs text-slate-300">{topic}</span>)}</div>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-t border-cyan-300/10 py-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">Practice progression</p>
          <h2 className="mt-2 text-2xl font-bold text-white">Choose the right challenge level</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {labLevels.map((item) => (
              <article key={item.level} className="rounded-xl border border-slate-800 bg-slate-950/70 p-6">
                <span className="rounded-full border border-amber-300/20 bg-amber-400/5 px-3 py-1 text-xs font-semibold text-amber-200">{item.level}</span>
                <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 leading-6 text-slate-400">{item.description}</p>
                <p className="mt-4 text-sm text-slate-500">Examples: {item.examples}</p>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
