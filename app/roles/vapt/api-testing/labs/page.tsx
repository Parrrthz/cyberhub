import Link from "next/link";
import { apiLabs } from "../_content";

const labQa = [
  { question: "Why capture a baseline before an API security test?", answer: "It proves normal behavior and lets the tester attribute a changed result to one controlled variable." },
  { question: "Why inspect server-side state after a write request?", answer: "A status or response body can be misleading; the persisted object shows whether the operation actually succeeded." },
  { question: "What should safe API evidence contain?", answer: "Scope, role, endpoint, prerequisite, redacted request and response, expected and actual behavior, state verification, impact, and remediation." },
];

export default function ApiLabsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">API Testing · Hands-on practice</p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">API Testing Practical Labs</h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">Fourteen structured labs covering messages, methods, JWT, object and function authorization, mass assignment, rate limits, data exposure, SSRF, GraphQL, Postman, Burp, and curl.</p>
        <div className="mt-6 flex flex-wrap gap-2">{["14 labs", "Local APIs", "Burp", "Postman", "curl", "Safe evidence"].map((badge) => <span key={badge} className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">{badge}</span>)}</div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Simple explanation</h2><p className="mt-4 leading-7 text-slate-300">Each lab follows the same professional loop: confirm scope, create disposable data, capture a valid baseline, change one variable, verify the complete response and state, retain minimal redacted evidence, and clean up.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Why it is important</h2><p className="mt-4 leading-7 text-slate-300">Practical repetition teaches the difference between a response anomaly and a validated security finding while building safe tool habits.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real-world example</h2><p className="mt-4 leading-7 text-slate-300">A consultant tests a staging order API with two approved users, proves a BOLA issue using one read-only request, stops before bulk access, and reports the missing ownership check.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real-world practical scenario</h2><p className="mt-4 leading-7 text-slate-300">Run OWASP crAPI, VAmPI, or Juice Shop locally. Create User A and User B data, scope only localhost, use synthetic values, and maintain a lab notebook with before-and-after state.</p></section>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">API request and response example</h2>
          <div className="mt-5 grid gap-6 lg:grid-cols-2">
            <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-100"><code>{`PATCH /api/v1/profile HTTP/1.1
Host: 127.0.0.1:8888
Content-Type: application/json
Authorization: Bearer eyJ...REDACTED

{"displayName":"Lab User"}`}</code></pre>
            <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-100"><code>{`HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: no-store

{"id":101,"displayName":"Lab User","role":"user"}`}</code></pre>
          </div>
        </section>

        <div className="mt-8 grid gap-6 xl:grid-cols-3">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Burp demonstration</h2><ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300"><li>Scope the local host.</li><li>Capture the baseline.</li><li>Send to Repeater.</li><li>Change one value.</li><li>Compare state and preserve evidence.</li></ol></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Postman demonstration</h2><ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300"><li>Create lab environment variables.</li><li>Use secret token values.</li><li>Save baseline and negative requests.</li><li>Add status and JSON assertions.</li></ol></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Curl workflow</h2><code className="mt-4 block overflow-x-auto rounded-lg border border-slate-800 bg-black/60 p-4 text-sm text-cyan-200">curl -i http://127.0.0.1:8888/api/v1/profile -H &quot;Authorization: Bearer $LAB_TOKEN&quot;</code></section>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Authentication and authorization flow</h2><p className="mt-4 leading-7 text-slate-300">Login with supplied lab credentials, capture the short-lived token, test missing or invalid token separately, then use valid tokens for two roles to test object and function permissions.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Common mistakes</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Testing public or production APIs without permission.</li><li>Using real personal data or active secrets.</li><li>Changing multiple request elements at once.</li><li>Skipping persisted-state verification and cleanup.</li></ul></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Security impact</h2><p className="mt-4 leading-7 text-slate-300">The lab categories model account takeover, data exposure, privilege escalation, business abuse, internal network access, and availability risk while keeping activity inside purpose-built environments.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Remediation basics</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Authorize every object and function.</li><li>Use strict input and output models.</li><li>Validate tokens and protect authentication flows.</li><li>Apply meaningful rate, network, logging, and monitoring controls.</li></ul></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">VAPT relevance</h2><p className="mt-4 leading-7 text-slate-300">These exercises practice the complete assessment workflow from endpoint capture through controlled validation, impact analysis, evidence, remediation, and cleanup.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">SOC relevance</h2><p className="mt-4 leading-7 text-slate-300">Labs develop the raw HTTP and identity context needed to investigate API gateway alerts, suspicious objects, token misuse, error bursts, and abnormal request rates.</p></section>
        </div>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">Practical labs</h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {apiLabs.map((lab, index) => (
              <section key={lab.title} className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6 shadow-lg shadow-black/20">
                <div className="flex items-start justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Lab {index + 1}</p><h3 className="mt-2 text-2xl font-bold text-white">{lab.title}</h3></div><span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-300">{lab.level}</span></div>
                <p className="mt-4 leading-7 text-slate-300">{lab.objective}</p>
                <p className="mt-4 text-sm font-semibold text-cyan-200">Target: {lab.target}</p>
                <ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300">{lab.workflow.map((step) => <li key={step}>{step}</li>)}</ol>
                <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/70 p-4"><p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">Evidence to keep</p><p className="mt-2 leading-7 text-slate-300">{lab.evidence}</p></div>
              </section>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Interview questions and answers</h2><div className="mt-5 space-y-4">{labQa.map((item) => <div key={item.question} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"><h3 className="font-semibold text-white">{item.question}</h3><p className="mt-2 leading-7 text-slate-300">{item.answer}</p></div>)}</div></section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Cheat sheet</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Scope, synthetic data, baseline, one change, state check, evidence, cleanup.</li><li>Use local crAPI, VAmPI, Juice Shop, Academy, or harmless httpbin requests.</li><li>Store lab tokens in variables and redact them everywhere.</li><li>Stop after minimum proof and never perform bulk access.</li></ul></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Summary</h2><p className="mt-4 leading-7 text-slate-300">The fourteen labs build tool fluency and a disciplined API testing method. Keep a notebook of endpoints, roles, objects, expected controls, results, impact, and remediation as your job-ready practice portfolio.</p></section>
        </div>

        <Link href="/roles/vapt/api-testing" className="mt-10 inline-flex rounded-xl border border-emerald-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/50 hover:bg-emerald-400/10">Back to API Testing Dashboard</Link>
      </article>
    </main>
  );
}
