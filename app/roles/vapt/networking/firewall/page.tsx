const firewallTypes = [
  {
    title: "Packet Filtering Firewall",
    explanation:
      "Filters traffic using basic fields such as source IP, destination IP, protocol, and port.",
  },
  {
    title: "Stateful Firewall",
    explanation:
      "Tracks connection state and allows return traffic for legitimate sessions.",
  },
  {
    title: "Proxy Firewall",
    explanation:
      "Acts as an intermediary between clients and servers, often inspecting application traffic.",
  },
  {
    title: "NGFW",
    explanation:
      "Next-Generation Firewall adds application awareness, user identity, IPS, malware controls, and deeper inspection.",
  },
  {
    title: "WAF",
    explanation:
      "Web Application Firewall protects web applications by inspecting HTTP requests for application-layer attacks.",
  },
];

const interviewQuestions = [
  {
    question: "What is a firewall?",
    answer:
      "A firewall is a security control that allows, denies, or inspects network traffic based on rules, state, applications, users, or content.",
  },
  {
    question: "What is the difference between stateless and stateful firewalls?",
    answer:
      "Stateless firewalls inspect packets independently. Stateful firewalls track connection state and understand whether traffic belongs to an established session.",
  },
  {
    question: "What is an allow rule and deny rule?",
    answer:
      "An allow rule permits matching traffic. A deny rule blocks matching traffic. Rules are usually evaluated in order based on firewall policy.",
  },
  {
    question: "What is a WAF?",
    answer:
      "A WAF is a Web Application Firewall. It inspects HTTP/HTTPS traffic and helps block web attacks such as SQL injection, XSS, and malicious request patterns.",
  },
  {
    question: "What is firewall evasion?",
    answer:
      "Firewall evasion means attempting to bypass filtering or inspection. In ethical VAPT, evasion testing must stay within written scope and avoid disruption.",
  },
  {
    question: "Why are ports and services important in firewall review?",
    answer:
      "Firewall rules commonly allow or deny traffic based on destination ports and services, so understanding ports helps validate exposure and access control.",
  },
];

export default function FirewallPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Firewall
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          A firewall controls network traffic between systems, networks, or
          applications. It is one of the most important defensive controls in
          enterprise, cloud, web, and internal network security.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            A firewall works like a controlled gate. Traffic is checked against
            rules such as source, destination, protocol, port, service, user,
            application, or request pattern. Matching traffic is allowed,
            denied, logged, or inspected more deeply.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">Firewall types</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {firewallTypes.map((type) => (
              <section
                key={type.title}
                className="rounded-lg border border-slate-800 bg-slate-950 p-6"
              >
                <h3 className="text-2xl font-bold text-white">
                  {type.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-300">
                  {type.explanation}
                </p>
              </section>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              Real-world example
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>Users can browse the internet on ports 80 and 443.</li>
              <li>SSH is allowed only from the admin VPN subnet.</li>
              <li>Database ports are allowed only from application servers.</li>
              <li>Inbound SMB and RDP from the internet are denied.</li>
              <li>A WAF inspects HTTP requests before they reach the web app.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Firewalls reduce exposed attack surface.</li>
              <li>They enforce segmentation between trust zones.</li>
              <li>They log traffic for monitoring and investigations.</li>
              <li>Misconfigured rules can expose sensitive services.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT engineers test whether firewall rules match the intended
              design, whether risky services are exposed, whether segmentation
              works, and whether WAF behavior changes web testing results.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC analysts use firewall logs to investigate blocked traffic,
              allowed sessions, scanning, policy violations, outbound threats,
              and unusual traffic between network segments.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Nmap</li>
              <li>Hping3 or packet crafting tools in labs</li>
              <li>Wireshark and tcpdump</li>
              <li>Firewall rulebase and logs</li>
              <li>Burp Suite for WAF-observed web testing</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -Pn 192.168.1.10
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sS -p 22,80,443 192.168.1.10
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sA 192.168.1.10
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nc -vz 192.168.1.10 443
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Create a legal lab target with two allowed ports and one blocked port.</li>
            <li>Run a normal Nmap scan and record open, closed, and filtered states.</li>
            <li>Change a firewall rule and repeat the scan.</li>
            <li>Capture traffic to see whether responses are returned or blocked.</li>
            <li>Write a finding explaining the rule, risk, evidence, and fix.</li>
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
            <li>Firewall rules usually allow or deny traffic.</li>
            <li>Packet filtering checks basic packet fields.</li>
            <li>Stateful firewalls track sessions.</li>
            <li>Proxy firewalls act as intermediaries.</li>
            <li>NGFW adds application, user, IPS, and threat features.</li>
            <li>WAF protects web applications at HTTP layer.</li>
            <li>Ports and services are central to firewall policy.</li>
            <li>Evasion testing must be authorized and scoped.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
