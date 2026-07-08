import Link from "next/link";

const modules = [
  {
    title: "Networking",
    href: "/roles/vapt/networking",
    summary: "OSI, TCP/IP, ports, DNS, routing, firewalls, VPNs, and packet analysis.",
  },
  {
    title: "Linux",
    href: "/roles/vapt/linux",
    summary: "Commands, permissions, services, processes, logs, and shell basics.",
  },
  {
    title: "Web Fundamentals",
    href: "/roles/vapt/web-fundamentals",
    summary: "Browsers, servers, HTML, JavaScript, cookies, sessions, and client-server flow.",
  },
  {
    title: "HTTP & HTTPS",
    href: "/roles/vapt/http-https",
    summary: "Requests, responses, headers, methods, status codes, TLS, and proxies.",
  },
  {
    title: "Burp Suite",
    href: "/roles/vapt/burp-suite",
    summary: "Proxy, Repeater, Intruder, Decoder, Comparer, and manual testing workflow.",
  },
  {
    title: "API Testing",
    href: "/roles/vapt/api-testing",
    summary: "REST APIs, JWT, OAuth basics, authorization testing, and Postman workflows.",
  },
  {
    title: "OWASP Top 10",
    href: "/roles/vapt/owasp-top-10",
    summary: "Broken access control, injection, XSS, SSRF, security misconfiguration, and more.",
  },
  {
    title: "Report Writing",
    href: "/roles/vapt/report-writing",
    summary: "Clear findings, risk rating, proof of concept, impact, and remediation guidance.",
  },
];

export default function VAPTPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Role path
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          VAPT: Vulnerability Assessment and Penetration Testing
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          VAPT is the process of finding security weaknesses, validating their
          real-world impact in a controlled way, and reporting clear remediation
          steps. A good VAPT learner understands technology, thinks like an
          attacker, and communicates like a consultant.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <section className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Responsibilities</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Understand scope, rules of engagement, and legal boundaries.</li>
              <li>Enumerate assets, services, endpoints, and attack surface.</li>
              <li>Validate vulnerabilities safely with proof of concept evidence.</li>
              <li>Explain business impact and practical remediation steps.</li>
            </ul>
          </section>

          <section className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Skills required</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Networking, Linux, and web fundamentals</li>
              <li>HTTP, APIs, authentication, and authorization</li>
              <li>Burp Suite, Nmap, Wireshark, FFUF, and Postman</li>
              <li>OWASP Top 10 and professional report writing</li>
            </ul>
          </section>

          <section className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Career path</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>Networking and Linux fundamentals</li>
              <li>Web and API testing labs</li>
              <li>VAPT Intern or Junior Security Tester</li>
              <li>VAPT Engineer or Security Consultant</li>
              <li>Senior Consultant, Red Team, or AppSec specialist</li>
            </ol>
          </section>
        </div>

        <section className="mt-12">
          <h2 className="text-3xl font-bold text-white">Learning modules</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {modules.map((module) => (
              <Link
                key={module.title}
                href={module.href}
                className="block rounded-lg border border-slate-800 bg-slate-950 p-6 transition hover:border-cyan-500 hover:bg-slate-900"
              >
                <h3 className="text-xl font-bold text-white">{module.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {module.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Common tools</h2>
            <ul className="mt-4 grid gap-2 text-slate-300 sm:grid-cols-2">
              <li>Nmap</li>
              <li>Burp Suite</li>
              <li>Wireshark</li>
              <li>FFUF</li>
              <li>Gobuster</li>
              <li>Nikto</li>
              <li>Postman</li>
              <li>Netcat</li>
            </ul>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Interview focus</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Explain vulnerability assessment vs penetration testing.</li>
              <li>Walk through how you test login, access control, and APIs.</li>
              <li>Describe how you rate risk and write remediation.</li>
              <li>Show that you understand legal scope and safe testing.</li>
            </ul>
          </div>
        </section>
      </section>
    </main>
  );
}
