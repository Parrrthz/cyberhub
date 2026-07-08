import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden border-b border-cyan-300/10 px-6 pb-20 pt-16 text-center md:pb-24 md:pt-24">
      <div className="absolute inset-0 -z-20 bg-[url('/cyberhub-hero.png')] bg-cover bg-center opacity-70" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(5,8,7,0.4)_0%,rgba(5,8,7,0.7)_52%,#050807_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-[radial-gradient(ellipse_at_bottom,rgba(16,185,129,0.12),transparent_65%)]" />

      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-7 flex w-fit flex-wrap justify-center gap-2 rounded-2xl border border-white/8 bg-black/25 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.24)] backdrop-blur-md">
          <span className="rounded-xl border border-cyan-300/20 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-100">
            Beginner friendly
          </span>
          <span className="rounded-xl border border-emerald-300/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-100">
            VAPT
          </span>
          <span className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-100">
            SOC
          </span>
        </div>

        <h1 className="mx-auto mb-6 bg-gradient-to-r from-white via-cyan-100 to-emerald-200 bg-clip-text text-5xl font-bold leading-none text-transparent drop-shadow-[0_0_36px_rgba(34,211,238,0.14)] md:text-7xl">
          CyberHub
        </h1>

        <h2 className="mb-6 text-2xl font-semibold text-white md:text-3xl">
          Learn Cyber Security From Beginner To Job-Ready
        </h2>

        <p className="mx-auto mb-10 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
          Learn VAPT, SOC, DFIR, Cloud Security,
          Red Teaming, Blue Teaming, Tools,
          Interview Questions, Labs and Career Guidance
          all in one platform.
        </p>

        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/roles"
            className="rounded-xl border border-emerald-200/50 bg-emerald-300 px-7 py-3.5 font-semibold text-[#05100c] shadow-[0_18px_50px_rgba(16,185,129,0.22)] transition hover:border-emerald-100 hover:bg-emerald-200 hover:shadow-[0_22px_60px_rgba(16,185,129,0.28)]"
          >
            Explore Roles
          </Link>

          <Link
            href="/roadmaps"
            className="rounded-xl border border-cyan-200/20 bg-black/35 px-7 py-3.5 font-semibold text-cyan-50 shadow-[0_18px_45px_rgba(0,0,0,0.28)] backdrop-blur-md transition hover:border-cyan-200/45 hover:bg-cyan-400/10"
          >
            View Roadmaps
          </Link>
        </div>
      </div>
    </section>
  );
}
