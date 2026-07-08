import Link from "next/link";

const roleInterviews = [
  { title: "VAPT", href: "/roles/vapt/networking/interview-questions", description: "Networking, Linux, web, API, Burp Suite, OWASP, and report-writing discussions.", accent: "text-emerald-300" },
  { title: "SOC Analyst", href: "/roles/soc/interview-questions", description: "SIEM, alert triage, log analysis, incident response, EDR, and detection questions.", accent: "text-cyan-300" },
  { title: "DFIR", href: "/roles/dfir/interview-questions", description: "Evidence handling, disk and memory forensics, timelines, and investigation workflows.", accent: "text-amber-300" },
  { title: "Cloud Security", href: "/roles/cloud-security/interview-questions", description: "Cloud IAM, shared responsibility, logging, containers, and multi-cloud security.", accent: "text-blue-300" },
  { title: "Blue Team", href: "/roles/blue-team/interview-questions", description: "Defense, threat hunting, hardening, detection engineering, and response scenarios.", accent: "text-cyan-300" },
  { title: "Red Team", href: "/roles/red-team/interview-questions", description: "Methodology, reconnaissance, exploitation, Active Directory, OPSEC, and reporting.", accent: "text-red-300" },
];

const quickLinks = [
  ["Networking", "/roles/vapt/networking/interview-questions"],
  ["Linux", "/roles/vapt/linux/interview-questions"],
  ["Web Fundamentals", "/roles/vapt/web-fundamentals/interview-questions"],
  ["HTTP & HTTPS", "/roles/vapt/http-https/interview-questions"],
  ["Burp Suite", "/roles/vapt/burp-suite/interview-questions"],
  ["API Testing", "/roles/vapt/api-testing/interview-questions"],
  ["OWASP Top 10", "/roles/vapt/owasp-top-10/interview-questions"],
  ["Report Writing", "/roles/vapt/report-writing/interview-questions"],
];

const levels = [
  { title: "Beginner", focus: "Definitions, core protocols, common commands, and clear foundational explanations.", badge: "Foundation" },
  { title: "Intermediate", focus: "Tool workflows, investigation steps, practical testing, and troubleshooting scenarios.", badge: "Applied" },
  { title: "Advanced", focus: "Business impact, attack chains, architecture tradeoffs, detection gaps, and remediation decisions.", badge: "Scenario" },
];

export default function InterviewQuestionsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <div className="border-b border-cyan-300/10 pb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">Interview preparation hub</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold text-white md:text-5xl">Prepare answers that connect theory to real security work</h1>
          <p className="mt-5 max-w-3xl leading-7 text-slate-300">Choose a role, revise focused topics, and practice explaining your workflow, evidence, impact, and recommendations.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/search?q=interview" className="rounded-lg border border-emerald-300/35 bg-emerald-400/15 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/60">Search interview topics</Link>
            <Link href="/roadmaps" className="rounded-lg border border-cyan-300/20 px-5 py-3 font-semibold text-cyan-100 transition hover:border-cyan-300/45 hover:bg-cyan-400/5">Review roadmaps</Link>
          </div>
        </div>

        <section className="py-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">Role paths</p>
          <h2 className="mt-2 text-2xl font-bold text-white">Interview preparation by role</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {roleInterviews.map((role) => (
              <Link key={role.title} href={role.href} className="group rounded-xl border border-slate-800 bg-slate-950/75 p-6 shadow-lg shadow-black/15 transition hover:border-cyan-300/35 hover:bg-cyan-400/5">
                <p className={`text-xs font-semibold uppercase tracking-wider ${role.accent}`}>Interview track</p>
                <h3 className="mt-3 text-xl font-bold text-white group-hover:text-cyan-100">{role.title}</h3>
                <p className="mt-3 leading-6 text-slate-400">{role.description}</p>
                <p className="mt-5 text-sm font-semibold text-cyan-300">Open questions</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-y border-cyan-300/10 py-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Quick revision</p>
          <h2 className="mt-2 text-2xl font-bold text-white">Topic-wise question banks</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {quickLinks.map(([title, href]) => <Link key={href} href={href} className="rounded-lg border border-slate-700 bg-slate-950/70 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-100">{title}</Link>)}
          </div>
        </section>

        <section className="py-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">Difficulty ladder</p>
          <h2 className="mt-2 text-2xl font-bold text-white">Build answers in three stages</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {levels.map((level) => (
              <article key={level.title} className="rounded-xl border border-slate-800 bg-slate-950/70 p-6">
                <span className="rounded-full border border-amber-300/20 bg-amber-400/5 px-3 py-1 text-xs font-semibold text-amber-200">{level.badge}</span>
                <h3 className="mt-4 text-xl font-bold text-white">{level.title}</h3>
                <p className="mt-3 leading-6 text-slate-400">{level.focus}</p>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
