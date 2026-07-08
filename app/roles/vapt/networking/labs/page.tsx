const labs = [
  {
    title: "Wireshark packet capture",
    goal: "Capture DNS, TCP handshake, and HTTP traffic in a safe lab.",
    tasks: ["Start capture", "Visit a lab site", "Filter DNS", "Find TCP handshake", "Save evidence"],
  },
  {
    title: "Nmap scanning lab",
    goal: "Discover hosts, ports, and services on an authorized lab network.",
    tasks: ["Run host discovery", "Run service detection", "Document open ports", "Explain risk"],
  },
  {
    title: "DNS enumeration lab",
    goal: "Query common DNS records and identify useful recon data.",
    tasks: ["Check A and AAAA", "Check MX and TXT", "Check NS", "Summarize findings"],
  },
  {
    title: "Port scanning lab",
    goal: "Compare TCP and UDP scanning behavior.",
    tasks: ["Scan top TCP ports", "Scan selected UDP ports", "Compare states", "Explain filtered ports"],
  },
  {
    title: "Firewall testing lab",
    goal: "Validate allowed, denied, and filtered traffic behavior.",
    tasks: ["Scan before rule change", "Apply lab rule", "Scan again", "Capture packets"],
  },
  {
    title: "Routing lab",
    goal: "Understand default gateway, route table, and traceroute path.",
    tasks: ["Check route table", "Run traceroute", "Identify hops", "Draw path"],
  },
  {
    title: "Subnetting exercises",
    goal: "Practice network ID, broadcast ID, host range, and CIDR sizing.",
    tasks: ["Calculate /24", "Calculate /25", "Calculate /26", "Calculate /27"],
  },
  {
    title: "Packet analysis lab",
    goal: "Turn packet evidence into a short analyst-style conclusion.",
    tasks: ["Open PCAP", "Identify endpoints", "Filter protocols", "Follow stream", "Write conclusion"],
  },
  {
    title: "Interview practical exercises",
    goal: "Practice explaining networking with tools and real examples.",
    tasks: ["Explain Nmap output", "Explain DNS lookup", "Explain TCP handshake", "Explain firewall result"],
  },
];

const interviewQuestions = [
  {
    question: "How should a beginner approach networking labs?",
    answer:
      "Use legal lab targets, define a clear goal, run one tool at a time, save evidence, and write what you learned.",
  },
  {
    question: "Why are labs important for VAPT interviews?",
    answer:
      "Labs help you explain real workflows, tool output, evidence, and remediation instead of only giving definitions.",
  },
  {
    question: "What should be included in a lab note?",
    answer:
      "Goal, scope, commands, screenshots or packet evidence, observations, risk, and conclusion.",
  },
  {
    question: "How do labs help SOC learning?",
    answer:
      "Labs create traffic and logs that can be analyzed for alert triage, packet analysis, and timeline practice.",
  },
];

export default function NetworkingLabsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Networking Labs
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          These hands-on labs turn networking theory into practical VAPT and
          SOC skills. Use only your own lab machines, training platforms, or
          explicitly authorized targets.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            A good lab has a clear goal, a safe scope, a small set of commands,
            and a written conclusion. The point is not just running tools; it is
            learning what the output means.
          </p>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Real-world example</h2>
            <p className="mt-4 leading-7 text-slate-300">
              A junior VAPT engineer scans a lab server, captures traffic,
              verifies open ports, checks DNS records, and writes a short
              finding explaining exposure, impact, and remediation.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Labs build confidence with tools and evidence.</li>
              <li>They connect interview answers to real examples.</li>
              <li>They help learners understand packets, ports, and logs.</li>
              <li>They create portfolio notes for job preparation.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Labs practice scanning, enumeration, firewall testing, DNS recon,
              packet capture, and report-style evidence collection.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Labs generate traffic that can be used for alert triage, packet
              analysis, DNS investigation, and timeline writing.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Nmap</li>
              <li>Wireshark</li>
              <li>tcpdump</li>
              <li>nslookup, dig, host</li>
              <li>traceroute, curl, netcat</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands to practice</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sV 192.168.1.10
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              tcpdump -i any -w lab.pcap
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              dig example.com MX
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              traceroute example.com
            </code>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">Hands-on labs</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {labs.map((lab) => (
              <article
                key={lab.title}
                className="rounded-lg border border-slate-800 bg-slate-950 p-6"
              >
                <h3 className="text-2xl font-bold text-white">{lab.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{lab.goal}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-300">
                  {lab.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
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
            <li>Use only legal lab targets.</li>
            <li>Write scope before commands.</li>
            <li>Capture evidence while testing.</li>
            <li>Explain what each tool output means.</li>
            <li>Practice Nmap, DNS, Wireshark, routing, and firewall labs.</li>
            <li>Turn labs into interview stories.</li>
            <li>End each lab with findings and remediation.</li>
            <li>Keep commands, screenshots, and notes organized.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
