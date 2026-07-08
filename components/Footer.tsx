export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-emerald-300/10 bg-[#030605]/80">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/45 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_120%,rgba(16,185,129,0.08),transparent_24rem)]" />
      <div className="relative mx-auto max-w-7xl px-6 py-12">
        <h3 className="bg-gradient-to-r from-white via-cyan-100 to-emerald-200 bg-clip-text text-2xl font-bold text-transparent">
          CyberHub
        </h3>

        <p className="mt-3 max-w-2xl leading-7 text-slate-300">
          Learn Cyber Security From Beginner To Expert.
        </p>

        <div className="mt-8 h-px max-w-md bg-gradient-to-r from-white/10 to-transparent" />
        <p className="mt-6 text-sm text-slate-500">
          © 2026 CyberHub. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
