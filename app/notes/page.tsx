import Link from "next/link";
import NotesLibrary from "@/components/notes/NotesLibrary";

export default function NotesPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <div className="border-b border-amber-300/10 pb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-300">Personal knowledge base</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold text-white md:text-5xl">Keep practical notes beside every CyberHub lesson</h1>
          <p className="mt-5 max-w-3xl leading-7 text-slate-300">Signed-in learners can write route-specific notes, revisit recent ideas, and organize revision by role and module. Notes remain stored locally in this browser.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/roles" className="rounded-lg border border-emerald-300/35 bg-emerald-400/15 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/60">Open learning paths</Link>
            <Link href="/dashboard" className="rounded-lg border border-cyan-300/25 px-5 py-3 font-semibold text-cyan-100 transition hover:border-cyan-300/50 hover:bg-cyan-400/5">View dashboard</Link>
          </div>
        </div>

        <div className="mt-10">
          <NotesLibrary />
        </div>
      </section>
    </main>
  );
}
