import Link from "next/link";

const roles = [
  {
    title: "VAPT",
    href: "/roles/vapt",
    text: "Vulnerability Assessment & Penetration Testing",
    tag: "Offensive",
  },
  {
    title: "SOC Analyst",
    href: "/roles/soc",
    text: "Security Monitoring and Incident Detection",
    tag: "Blue Team",
  },
  {
    title: "DFIR",
    href: "/roles/dfir",
    text: "Digital Forensics & Incident Response",
    tag: "Investigation",
  },
  {
    title: "Cloud Security",
    href: "/roles/cloud-security",
    text: "AWS, Azure and GCP Security",
    tag: "Cloud",
  },
  {
    title: "Red Team",
    href: "/roles/red-team",
    text: "Offensive Security & Adversary Simulation",
    tag: "Advanced",
  },
  {
    title: "Blue Team",
    href: "/roles/blue-team",
    text: "Threat Hunting and Defense Operations",
    tag: "Defense",
  },
];

export default function FeaturedRoles() {
  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-black/10 px-6 py-16 md:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.06),transparent_34rem)]" />
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-white md:text-4xl">
          Featured Roles
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {roles.map((role) => (
            <Link
              key={role.title}
              href={role.href}
              className="group relative block min-h-56 overflow-hidden rounded-2xl border border-cyan-200/12 bg-[#081011]/80 p-6 shadow-[0_22px_60px_rgba(0,0,0,0.24)] transition hover:border-emerald-300/35 hover:bg-[#0b1717]/90 hover:shadow-[0_26px_70px_rgba(0,0,0,0.3),0_0_35px_rgba(16,185,129,0.08)]"
            >
              <div className="absolute right-0 top-0 h-24 w-24 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.1),transparent_68%)]" />
              <span className="rounded-lg border border-emerald-300/20 bg-emerald-400/8 px-3 py-1 text-xs font-semibold text-emerald-100">
                {role.tag}
              </span>
              <h3 className="mt-4 text-2xl font-bold text-white">
                {role.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-300">{role.text}</p>
              <div className="mt-6 h-px w-12 bg-gradient-to-r from-emerald-300 to-cyan-300 transition-all group-hover:w-24" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
