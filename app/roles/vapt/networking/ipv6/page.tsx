const ipv6Types = [
  {
    title: "Global Unicast",
    example: "2001:db8::10",
    explanation:
      "Publicly routable IPv6 addresses used for communication across the internet.",
  },
  {
    title: "Link Local",
    example: "fe80::1",
    explanation:
      "Automatically available on local links and used for neighbor discovery and local communication.",
  },
  {
    title: "Loopback",
    example: "::1",
    explanation:
      "The local host address, similar to 127.0.0.1 in IPv4.",
  },
  {
    title: "Unique Local",
    example: "fc00::/7",
    explanation:
      "Private-style IPv6 addressing for internal networks.",
  },
];

const interviewQuestions = [
  {
    question: "What is IPv6?",
    answer:
      "IPv6 is the newer Internet Protocol version that uses 128-bit addresses and was introduced to solve IPv4 address exhaustion.",
  },
  {
    question: "Why was IPv6 introduced?",
    answer:
      "IPv6 was introduced because IPv4 has limited address space. IPv6 provides a much larger address space for modern networks.",
  },
  {
    question: "What is the IPv6 loopback address?",
    answer: "The IPv6 loopback address is ::1.",
  },
  {
    question: "What is a link-local IPv6 address?",
    answer:
      "A link-local address starts with fe80::/10 and is used only on the local network link.",
  },
  {
    question: "How is IPv6 relevant to VAPT?",
    answer:
      "VAPT engineers check IPv6 exposure, firewall rules, neighbor discovery behavior, dual-stack services, and assets missed by IPv4-only testing.",
  },
];

export default function IPv6Page() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          IPv6
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          IPv6 is the modern IP addressing system built to replace IPv4 address
          limitations. It uses 128-bit addresses and is common in cloud,
          mobile, ISP, and enterprise environments.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            IPv6 addresses are written in hexadecimal groups separated by
            colons. Instead of a small IPv4 space like 192.168.1.10, IPv6 can
            represent a huge number of devices and networks.
          </p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          {ipv6Types.map((type) => (
            <section
              key={type.title}
              className="rounded-lg border border-slate-800 bg-slate-950 p-6"
            >
              <p className="text-sm text-cyan-300">{type.example}</p>
              <h2 className="mt-2 text-2xl font-bold text-white">
                {type.title}
              </h2>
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
              <li>A laptop receives both IPv4 and IPv6 addresses.</li>
              <li>The browser prefers IPv6 if a website has an AAAA record.</li>
              <li>The firewall must control IPv6 separately from IPv4.</li>
              <li>A tester checks whether services are exposed over IPv6.</li>
              <li>SOC logs include IPv6 source and destination addresses.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>IPv6 solves IPv4 address exhaustion.</li>
              <li>Dual-stack networks can expose services unexpectedly.</li>
              <li>IPv6 has different discovery and addressing behavior.</li>
              <li>IPv6 firewall rules must be reviewed separately.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">IPv4 vs IPv6</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <p className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
              IPv4 uses 32-bit dotted decimal addresses.
            </p>
            <p className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
              IPv6 uses 128-bit hexadecimal addresses.
            </p>
            <p className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
              IPv4 commonly relies on NAT because public space is limited.
            </p>
            <p className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
              IPv6 gives far more address space but still needs filtering.
            </p>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT engineers verify IPv6 scope, discover dual-stack services,
              test IPv6 firewall rules, and check whether IPv6 bypasses
              controls configured only for IPv4.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC teams parse IPv6 logs, correlate addresses to assets, and
              detect suspicious IPv6 traffic or unexpected external exposure.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>ping -6</li>
              <li>traceroute6 or tracert -6</li>
              <li>Nmap IPv6 mode</li>
              <li>Wireshark</li>
              <li>ip addr and firewall logs</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ip -6 addr
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ping -6 ::1
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -6 -sV 2001:db8::10
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              dig AAAA example.com
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Check your IPv6 addresses and identify link-local addresses.</li>
            <li>Ping the IPv6 loopback address ::1.</li>
            <li>Query a website AAAA record.</li>
            <li>Capture IPv6 traffic in Wireshark.</li>
            <li>Write whether any service is reachable over IPv6 in your lab.</li>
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
            <li>IPv6 is 128-bit addressing.</li>
            <li>IPv6 was introduced because IPv4 space is limited.</li>
            <li>Loopback is ::1.</li>
            <li>Link-local commonly starts with fe80.</li>
            <li>Global unicast is internet-routable.</li>
            <li>AAAA records map names to IPv6.</li>
            <li>Dual-stack means IPv4 and IPv6 together.</li>
            <li>IPv6 still needs firewall controls.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
