export default function SearchBox() {
  return (
    <section className="relative z-10 -mt-8 px-6 pb-8 pt-0">
      <form action="/search" role="search" className="mx-auto max-w-3xl rounded-2xl border border-cyan-200/15 bg-[#081011]/88 p-2.5 shadow-[0_24px_70px_rgba(0,0,0,0.38),0_0_35px_rgba(34,211,238,0.06)] backdrop-blur-xl">
        <label className="sr-only" htmlFor="cyberhub-search">
          Search CyberHub
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id="cyberhub-search"
            name="q"
            type="search"
            placeholder="Search VAPT, SOC, Nmap, Burp Suite, OWASP..."
            className="min-w-0 flex-1 rounded-xl border border-white/8 bg-black/30 px-5 py-4 text-base text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-emerald-300/50 focus:bg-black/45 focus:ring-4 focus:ring-emerald-300/8 md:text-lg"
          />
          <button type="submit" className="rounded-xl border border-emerald-300/35 bg-emerald-400/15 px-6 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/60 hover:bg-emerald-400/20">Search</button>
        </div>
      </form>
    </section>
  );
}
