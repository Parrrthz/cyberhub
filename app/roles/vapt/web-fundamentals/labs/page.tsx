import Link from "next/link";
import { webLabs } from "../_content";

export default function WebFundamentalsLabsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Phase 17
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Web Fundamentals Practical Labs
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          Hands-on labs for browser DevTools, HTTP requests, HTML, JavaScript,
          cookies, CORS, JWT, authentication, and authorization. Practice only
          on your own app, safe public examples, or authorized labs.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {[
            ["Browser Demonstration", "Use a real browser and reload pages with DevTools open."],
            ["Developer Tools", "Capture evidence from Network, Application, Elements, Console, and Security tabs."],
            ["VAPT Workflow", "Turn each observation into impact, proof, and remediation notes."],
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
          {webLabs.map((lab) => (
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
          <h2 className="text-2xl font-bold text-white">Lab Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {[
              "curl -I https://example.com",
              "curl -v https://example.com",
              "nslookup example.com",
              "curl -H \"Origin: https://lab.example\" -I https://example.com",
              "curl -H \"Accept: application/json\" https://example.com/api",
              "Open DevTools > Network > Preserve log > Reload",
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
            Complete each lab with evidence: screenshot note, request, response,
            storage observation, security implication, VAPT relevance, and SOC
            relevance.
          </p>
        </section>

        <Link
          href="/roles/vapt/web-fundamentals"
          className="mt-10 inline-flex rounded-xl border border-cyan-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-cyan-100 transition hover:border-cyan-300/45 hover:bg-cyan-400/10"
        >
          Back to Web Fundamentals Dashboard
        </Link>
      </section>
    </main>
  );
}
