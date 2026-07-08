import Link from "next/link";
import { apiInterviewQuestions } from "../_content";

const request = `GET /api/v1/orders/101 HTTP/1.1
Host: api.example.test
Accept: application/json
Authorization: Bearer eyJ...REDACTED...signature`;

const response = `HTTP/1.1 403 Forbidden
Content-Type: application/json
Cache-Control: no-store

{"error":"forbidden","message":"Object access denied"}`;

export default function ApiInterviewQuestionsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">API Testing · Interview preparation</p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">110 API Testing Interview Questions with Answers</h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">Prepare for practical API security interviews across protocols, contracts, identity, authorization, tools, OWASP API risks, GraphQL, and methodology.</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {["110 Q&A", "API Security", "VAPT", "Practical answers", "Revision"].map((badge) => (
            <span key={badge} className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">{badge}</span>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Simple explanation</h2><p className="mt-4 leading-7 text-slate-300">Strong API interview answers connect the contract, identity, object, action, server-side control, test method, evidence, impact, and remediation instead of only naming a tool or vulnerability.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Why it is important</h2><p className="mt-4 leading-7 text-slate-300">Interviewers need to know that you can test safely, distinguish authentication from authorization, interpret raw messages, validate server state, and communicate a defensible conclusion.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real-world example</h2><p className="mt-4 leading-7 text-slate-300">For BOLA, explain how User A&apos;s token and User B&apos;s lab object ID are combined in Repeater, why a 403 is expected, which response fields and state you inspect, and how ownership checks fix the issue.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Real-world practical scenario</h2><p className="mt-4 leading-7 text-slate-300">Choose ten random questions, answer each in under one minute, then demonstrate three answers using local crAPI, VAmPI, Juice Shop, or a PortSwigger Academy lab. Preserve redacted evidence.</p></section>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">API request and response example</h2>
          <div className="mt-5 grid gap-6 lg:grid-cols-2">
            {[{ label: "Request", value: request }, { label: "Response", value: response }].map((block) => (
              <div key={block.label} className="overflow-hidden rounded-xl border border-slate-800 bg-black/60"><p className="border-b border-slate-800 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">{block.label}</p><pre className="overflow-x-auto p-5 text-sm leading-7 text-cyan-100"><code>{block.value}</code></pre></div>
            ))}
          </div>
        </section>

        <div className="mt-8 grid gap-6 xl:grid-cols-3">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Burp demonstration</h2><ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300"><li>Capture a valid local API request.</li><li>Send it to Repeater and label the baseline.</li><li>Change one token, ID, method, or field.</li><li>Compare status, JSON, ownership, and state.</li></ol></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Postman demonstration</h2><ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300"><li>Create base_url and secret token variables.</li><li>Add baseline and negative requests.</li><li>Use the Authorization tab.</li><li>Add assertions for status and sensitive fields.</li></ol></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Curl workflow</h2><code className="mt-4 block overflow-x-auto rounded-lg border border-slate-800 bg-black/60 p-4 text-sm text-cyan-200">curl -i http://127.0.0.1:8888/api/v1/orders/101 -H &quot;Authorization: Bearer $LAB_TOKEN&quot;</code></section>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Authentication and authorization</h2><p className="mt-4 leading-7 text-slate-300">Authentication proves the caller&apos;s identity. Authorization checks that identity&apos;s role, tenant, object ownership, function permission, and workflow state. Explain and test these controls separately.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Common mistakes</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Giving only definitions with no test workflow.</li><li>Calling every identifier issue IDOR without proving unauthorized access.</li><li>Ignoring response fields and server-side state.</li><li>Showing active tokens in interview evidence.</li></ul></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Security impact</h2><p className="mt-4 leading-7 text-slate-300">API flaws can cause account takeover, cross-user or cross-tenant data access, administrative actions, business abuse, secret leakage, internal network access, and service disruption.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Remediation basics</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Deny by default and authorize every object and function.</li><li>Validate strict request and response schemas.</li><li>Protect tokens, apply rate limits, and log security decisions.</li><li>Add negative tests and retest fixes.</li></ul></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">VAPT relevance</h2><p className="mt-4 leading-7 text-slate-300">The question bank practices attack-surface mapping, manual validation, authorization matrices, token testing, abuse controls, evidence, and remediation used in API assessments.</p></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">SOC relevance</h2><p className="mt-4 leading-7 text-slate-300">The same concepts help analysts interpret gateway logs, token claims, object access, endpoint abuse, rate spikes, OAST indicators, and suspicious API error patterns.</p></section>
        </div>

        <section className="mt-8 rounded-2xl border border-emerald-300/20 bg-emerald-400/5 p-6"><h2 className="text-xl font-bold text-white">Practical lab</h2><p className="mt-4 leading-7 text-slate-300">Demonstrate five answers on a safe local API: one request anatomy example, one authentication negative test, one object authorization test, one input schema test, and one rate-limit observation. Create a redacted evidence pack.</p></section>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">Interview questions and answers</h2>
          <div className="mt-6 space-y-4">
            {apiInterviewQuestions.map((item, index) => (
              <section key={`${index}-${item.question}`} className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Question {index + 1}</p>
                <h3 className="mt-2 text-lg font-bold text-white">{item.question}</h3>
                <p className="mt-3 leading-7 text-slate-300">{item.answer}</p>
              </section>
            ))}
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Cheat sheet</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300"><li>Contract, identity, object, action, expected control, test, evidence.</li><li>Burp for raw control, Postman for collections, curl for portable reproduction.</li><li>A token can be valid while the requested object or function is forbidden.</li><li>Change one variable, check full response and server state, stop after minimum proof.</li></ul></section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-xl font-bold text-white">Summary</h2><p className="mt-4 leading-7 text-slate-300">You now have 110 practical questions spanning the complete CyberHub API Testing path. Pair concise definitions with one safe workflow, expected result, evidence point, impact, and remediation.</p></section>
        </div>

        <Link href="/roles/vapt/api-testing" className="mt-10 inline-flex rounded-xl border border-emerald-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/50 hover:bg-emerald-400/10">Back to API Testing Dashboard</Link>
      </article>
    </main>
  );
}
