import Link from "next/link";
import { linuxLabs } from "../_content";

export default function LinuxLabsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Phase 15
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Linux Practical Labs
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          Hands-on Linux practice for beginners, VAPT learners, SOC analysts,
          and interview preparation. Run these only in your own VM, WSL, or an
          authorized lab environment.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {[
            ["Meaning", "Linux labs convert command knowledge into muscle memory."],
            ["Purpose", "Practice navigation, files, logs, services, users, networking, scripting, and enumeration."],
            ["Practical Setup", "Use Ubuntu, Kali, Debian, or WSL with a non-production test folder."],
          ].map(([title, body]) => (
            <section
              key={title}
              className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6"
            >
              <h2 className="text-xl font-bold text-white">{title}</h2>
              <p className="mt-3 leading-7 text-slate-300">{body}</p>
            </section>
          ))}
        </div>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          {linuxLabs.map((lab) => (
            <article
              key={lab.title}
              className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6"
            >
              <h2 className="text-2xl font-bold text-white">{lab.title}</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300">
                {lab.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
          <h2 className="text-2xl font-bold text-white">Lab Cheat Sheet</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {[
              "pwd && ls -la",
              "find /etc -type f -name \"*.conf\" 2>/dev/null",
              "grep -R \"PermitRootLogin\" /etc/ssh 2>/dev/null",
              "ss -tulpen",
              "journalctl -xe",
              "find / -perm -4000 -type f 2>/dev/null",
            ].map((command) => (
              <code
                key={command}
                className="block overflow-x-auto rounded-lg border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200"
              >
                {command}
              </code>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
          <h2 className="text-2xl font-bold text-white">Summary</h2>
          <p className="mt-4 leading-7 text-slate-300">
            Finish each lab with notes: command used, output observed, security
            meaning, VAPT relevance, SOC relevance, and one interview-style
            explanation.
          </p>
        </section>

        <Link
          href="/roles/vapt/linux"
          className="mt-10 inline-flex rounded-xl border border-cyan-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-cyan-100 transition hover:border-cyan-300/45 hover:bg-cyan-400/10"
        >
          Back to Linux Dashboard
        </Link>
      </section>
    </main>
  );
}
