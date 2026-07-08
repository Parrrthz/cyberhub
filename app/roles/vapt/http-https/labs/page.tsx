import Link from "next/link";
import { httpLabs } from "../_content";

export default function HttpHttpsLabsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Phase 20
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          HTTP & HTTPS Practical Labs
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          Practice with Browser DevTools Network tab, curl, request headers,
          response headers, cookies, status codes, TLS certificates, Burp Proxy,
          API requests, authentication headers, and content types. Use only safe
          public sites, your own apps, or authorized labs.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {[
            ["DevTools flow", "Open Network tab, reload, click requests, and inspect Headers, Cookies, Payload, Response, and Timing."],
            ["Burp flow", "Proxy only authorized traffic, capture requests, understand changes, and forward safely."],
            ["Evidence flow", "Write method, URL, status, headers, cookies, impact, and remediation notes."],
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
          {httpLabs.map((lab) => (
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
          <h2 className="text-2xl font-bold text-white">Lab commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {[
              "curl -I https://example.com",
              "curl -v https://example.com",
              "curl -X GET https://example.com",
              "curl -X POST https://example.com/login",
              "curl -H \"Authorization: Bearer token_here\" https://example.com/api/user",
              "curl -H \"Content-Type: application/json\" -d \"{\\\"email\\\":\\\"test@example.com\\\"}\" https://example.com/login",
              "openssl s_client -connect example.com:443",
              "Open DevTools > Network tab > Reload page > Click request > Check Headers, Cookies, Payload, Response",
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
            Finish each lab by documenting the request, response, headers,
            status code, cookies or token behavior, TLS observation, VAPT
            relevance, and SOC evidence value.
          </p>
        </section>

        <Link
          href="/roles/vapt/http-https"
          className="mt-10 inline-flex rounded-xl border border-cyan-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-cyan-100 transition hover:border-cyan-300/45 hover:bg-cyan-400/10"
        >
          Back to HTTP & HTTPS Dashboard
        </Link>
      </section>
    </main>
  );
}
