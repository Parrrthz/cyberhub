import Link from "next/link";
import { burpLabs } from "../_content";

const labQuestions = [
  {
    question: "Why should a tester capture a baseline before modifying a request?",
    answer:
      "The baseline proves normal behavior and makes it possible to attribute a response change to one controlled test variable.",
  },
  {
    question: "What evidence should a Burp lab report include?",
    answer:
      "Include scope, prerequisite role, redacted request, relevant response, expected versus actual behavior, impact, and reproducible steps.",
  },
  {
    question: "When should a lab test stop?",
    answer:
      "Stop when the learning objective or minimum proof is reached, the result could affect unrelated data, scope becomes uncertain, or the target behaves unexpectedly.",
  },
];

export default function BurpLabsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-orange-300">
          Burp Suite · Hands-on practice
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Burp Suite Practical Labs
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          Thirteen structured exercises covering capture, request modification,
          sessions, access control, APIs, OAST, endpoint discovery, and WebSockets.
          Complete them only in the named training environments or systems you
          have explicit written authorization to test.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {["13 labs", "PortSwigger Academy", "Local Juice Shop", "Evidence", "Safe scope"].map(
            (badge) => (
              <span
                key={badge}
                className="rounded-full border border-orange-300/25 bg-orange-400/10 px-3 py-1 text-sm font-semibold text-orange-100"
              >
                {badge}
              </span>
            ),
          )}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">Theory</h2>
            <p className="mt-4 leading-7 text-slate-300">
              A practical Burp test follows a repeatable loop: confirm scope,
              capture normal behavior, choose the correct tool, change one variable,
              inspect the complete result, preserve evidence, and restore state.
            </p>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">Why it is important</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Hands-on repetition turns HTTP theory into reliable testing skill and
              teaches when a response difference is meaningful, when more evidence
              is needed, and when safety requires stopping.
            </p>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">Real-world example</h2>
            <p className="mt-4 leading-7 text-slate-300">
              A VAPT consultant maps a staging API, reproduces a suspected object
              authorization issue with two approved test accounts, records the
              smallest safe proof, and gives developers exact remediation guidance.
            </p>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">Practical scenario</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Create a fresh Burp project for each lab, add only its unique host to
              scope, use Burp Browser, label the baseline, complete the minimum
              objective, redact evidence, and remove session material afterward.
            </p>
          </section>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">Burp demonstration</h2>
          <div className="mt-5 grid gap-6 lg:grid-cols-2">
            <ol className="list-decimal space-y-3 pl-5 leading-7 text-slate-300">
              <li>Open a PortSwigger Academy lab in Burp Browser.</li>
              <li>Add only the generated lab host to Target scope.</li>
              <li>Capture the baseline and send it to Repeater.</li>
              <li>Change one lab-approved value and compare the response.</li>
              <li>Save a redacted request, response, conclusion, and remediation note.</li>
            </ol>
            <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-black/60 p-5 text-sm leading-7 text-cyan-200">
              <code>{`POST /login HTTP/1.1
Host: LAB-ID.web-security-academy.net
Content-Type: application/x-www-form-urlencoded
Cookie: session=REDACTED

username=wiener&password=REDACTED`}</code>
            </pre>
          </div>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-cyan-300/30 bg-slate-900/70 p-5 text-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
                Screenshot placeholder
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Scoped Target site map and filtered HTTP history.
              </p>
            </div>
          </div>
          <div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-cyan-300/30 bg-slate-900/70 p-5 text-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
                Screenshot placeholder
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Redacted Repeater baseline, modified request, and response evidence.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              The labs practice attack-surface mapping, authentication, access
              control, token handling, API testing, SSRF validation, and evidence
              collection used in web application penetration tests.
            </p>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Analysts learn to read raw requests, recognize unusual headers and
              sessions, reproduce alerts in an isolated lab, and translate web
              traffic into useful detection and incident evidence.
            </p>
          </section>
        </div>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">Practical labs</h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {burpLabs.map((lab, index) => (
              <section
                key={lab.title}
                className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6 shadow-lg shadow-black/20"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-orange-300">
                      Lab {index + 1}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-white">{lab.title}</h3>
                  </div>
                  <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-300">
                    {lab.level}
                  </span>
                </div>
                <p className="mt-4 leading-7 text-slate-300">{lab.objective}</p>
                <p className="mt-4 text-sm font-semibold text-cyan-200">
                  Target: {lab.target}
                </p>
                <ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-300">
                  {lab.workflow.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                  <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
                    Evidence to keep
                  </p>
                  <p className="mt-2 leading-7 text-slate-300">{lab.evidence}</p>
                </div>
              </section>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
          <h2 className="text-2xl font-bold text-white">
            Interview questions and answers
          </h2>
          <div className="mt-5 space-y-4">
            {labQuestions.map((item) => (
              <div key={item.question} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
                <h3 className="font-semibold text-white">{item.question}</h3>
                <p className="mt-2 leading-7 text-slate-300">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">Cheat sheet</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300">
              <li>Scope first; use one project and one target per exercise.</li>
              <li>Capture baseline; change one variable; compare complete responses.</li>
              <li>Use supplied lab accounts, identifiers, payloads, and limits.</li>
              <li>Redact cookies, tokens, credentials, and personal data.</li>
              <li>Stop after minimum proof and restore any changed lab state.</li>
            </ul>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6">
            <h2 className="text-xl font-bold text-white">Summary</h2>
            <p className="mt-4 leading-7 text-slate-300">
              These labs take you from first capture through controlled access,
              API, token, upload, CORS, SSRF, brute-force, discovery, and WebSocket
              exercises. Keep a lab notebook so every result includes scope,
              evidence, conclusion, and remediation.
            </p>
          </section>
        </div>

        <Link
          href="/roles/vapt/burp-suite"
          className="mt-10 inline-flex rounded-xl border border-orange-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-orange-100 transition hover:border-orange-300/50 hover:bg-orange-400/10"
        >
          Back to Burp Suite Dashboard
        </Link>
      </article>
    </main>
  );
}
