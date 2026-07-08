const proxyTypes = [
  {
    title: "Forward proxy",
    explanation:
      "Sits between clients and the internet. It can filter browsing, cache content, log requests, and enforce policy.",
  },
  {
    title: "Reverse proxy",
    explanation:
      "Sits in front of servers. It can load balance, terminate TLS, route requests, and protect backend applications.",
  },
  {
    title: "Burp Suite proxy",
    explanation:
      "Intercepts browser traffic for authorized web and API testing so requests can be inspected and modified.",
  },
  {
    title: "Nginx reverse proxy",
    explanation:
      "A common reverse proxy used to route web traffic to backend applications and apply TLS or header controls.",
  },
];

const interviewQuestions = [
  {
    question: "What is a proxy?",
    answer:
      "A proxy is an intermediary that receives traffic from one side and forwards it to another side, often adding logging, filtering, routing, or inspection.",
  },
  {
    question: "What is the difference between forward proxy and reverse proxy?",
    answer:
      "A forward proxy represents clients going outward. A reverse proxy represents servers and receives inbound client traffic before forwarding it to backend services.",
  },
  {
    question: "Why is Burp Suite proxy used in VAPT?",
    answer:
      "Burp Suite proxy lets testers intercept HTTP traffic, inspect requests, modify parameters, replay traffic, and understand application behavior.",
  },
  {
    question: "What security issues can proxies introduce?",
    answer:
      "Proxies can introduce header trust issues, misrouting, weak TLS settings, exposed admin panels, cache leaks, and incorrect client IP handling.",
  },
  {
    question: "What is X-Forwarded-For?",
    answer:
      "X-Forwarded-For is an HTTP header often used by proxies to pass the original client IP address to backend applications.",
  },
];

export default function ProxyPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Proxy
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          A proxy forwards traffic between clients and servers. In
          cybersecurity, proxies are used for browsing control, reverse proxy
          routing, web testing, logging, caching, and traffic inspection.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            Instead of a client talking directly to a server, the client talks
            to a proxy. The proxy then forwards the request, receives the
            response, and sends it back. This creates a useful control point for
            inspection, security, and routing.
          </p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          {proxyTypes.map((type) => (
            <section
              key={type.title}
              className="rounded-lg border border-slate-800 bg-slate-950 p-6"
            >
              <h2 className="text-2xl font-bold text-white">{type.title}</h2>
              <p className="mt-3 leading-7 text-slate-300">
                {type.explanation}
              </p>
            </section>
          ))}
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Real-world example</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>A browser sends web traffic through Burp Suite during testing.</li>
              <li>Burp intercepts the HTTP request before it reaches the app.</li>
              <li>The tester modifies a parameter safely in scope.</li>
              <li>A reverse proxy routes production traffic to backend services.</li>
              <li>Logs record client IP, path, method, status code, and user agent.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Proxies are key points for inspection and logging.</li>
              <li>Reverse proxies hide and protect backend services.</li>
              <li>Proxy headers can affect authentication and rate limits.</li>
              <li>Burp Suite proxy is central to web and API testing.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT engineers use proxies to intercept web traffic, test
              authorization, inspect headers, replay requests, and identify
              reverse proxy or trust-boundary misconfigurations.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC analysts use proxy logs to investigate browsing activity,
              malware callbacks, blocked domains, data exfiltration attempts,
              and suspicious user-agent patterns.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Burp Suite</li>
              <li>OWASP ZAP</li>
              <li>Nginx</li>
              <li>Squid proxy</li>
              <li>Proxy and web server logs</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              curl -x http://127.0.0.1:8080 http://example.com
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              curl -I https://example.com
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nginx -t
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              tail -f /var/log/nginx/access.log
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Configure a browser to use Burp Suite proxy.</li>
            <li>Visit a legal lab web application.</li>
            <li>Intercept a request and identify method, path, headers, and body.</li>
            <li>Send the request to Repeater and change a harmless parameter.</li>
            <li>Review how proxy logs record the request.</li>
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">
            Interview questions and answers
          </h2>
          <div className="mt-6 space-y-5">
            {interviewQuestions.map((item) => (
              <article
                key={item.question}
                className="rounded-lg border border-slate-800 bg-slate-950 p-6"
              >
                <h3 className="text-xl font-bold text-white">
                  {item.question}
                </h3>
                <p className="mt-3 leading-7 text-slate-300">{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-cyan-900 bg-cyan-950/30 p-6">
          <h2 className="text-2xl font-bold text-white">Cheat sheet</h2>
          <ul className="mt-4 grid gap-2 text-slate-200 md:grid-cols-2">
            <li>Forward proxy represents clients.</li>
            <li>Reverse proxy represents servers.</li>
            <li>Burp proxy supports web and API testing.</li>
            <li>Nginx is commonly used as a reverse proxy.</li>
            <li>Proxy logs are useful SOC evidence.</li>
            <li>X-Forwarded-For can carry original client IP.</li>
            <li>Misconfigured proxy headers can create security bugs.</li>
            <li>Proxies are inspection and control points.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
