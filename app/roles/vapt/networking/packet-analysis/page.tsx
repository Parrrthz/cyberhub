const packetConcepts = [
  {
    title: "Packet structure",
    explanation:
      "A packet includes protocol headers and payload. Analysts review Ethernet, IP, TCP/UDP, and application-layer fields depending on the traffic.",
  },
  {
    title: "TCP handshake",
    explanation:
      "TCP connections usually begin with SYN, SYN-ACK, and ACK packets before application data is sent.",
  },
  {
    title: "HTTP packets",
    explanation:
      "HTTP packets can show methods, paths, headers, status codes, cookies, and request bodies when traffic is not encrypted.",
  },
  {
    title: "DNS packets",
    explanation:
      "DNS packets show queries, responses, record types, response codes, resolvers, and domains contacted by a host.",
  },
];

const workflow = [
  "Define the question: troubleshooting, security alert, or lab validation.",
  "Open the PCAP and identify endpoints, protocols, and conversations.",
  "Filter high-signal traffic such as DNS, TCP handshakes, HTTP, or a specific IP.",
  "Follow relevant streams or inspect packet fields.",
  "Write evidence: source, destination, time, protocol, finding, and impact.",
];

const interviewQuestions = [
  {
    question: "What is packet analysis?",
    answer:
      "Packet analysis is the process of inspecting captured network packets to understand communication, troubleshoot problems, or investigate suspicious activity.",
  },
  {
    question: "What is inside a packet?",
    answer:
      "A packet contains headers and data. Depending on the layer, it can include MAC addresses, IP addresses, ports, flags, protocol fields, and payload.",
  },
  {
    question: "What are the TCP handshake packets?",
    answer:
      "The TCP three-way handshake uses SYN, SYN-ACK, and ACK packets.",
  },
  {
    question: "Why are DNS packets useful in investigations?",
    answer:
      "DNS packets reveal which domains a host tried to resolve, which can help identify malware, phishing, command-and-control, or normal browsing.",
  },
  {
    question: "How do you analyze an HTTP request in a packet capture?",
    answer:
      "Filter for HTTP traffic, identify the request, review method, path, host header, status code, and then follow the TCP stream if needed.",
  },
];

export default function PacketAnalysisPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Packet Analysis
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          Packet analysis means reading captured network traffic to understand
          what systems communicated, which protocols were used, what happened,
          and whether the activity was normal or suspicious.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            A packet capture is a recording of network conversations. Packet
            analysis is the skill of filtering that recording, reading protocol
            fields, following conversations, and turning packet evidence into a
            clear technical conclusion.
          </p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          {packetConcepts.map((concept) => (
            <section
              key={concept.title}
              className="rounded-lg border border-slate-800 bg-slate-950 p-6"
            >
              <h2 className="text-2xl font-bold text-white">
                {concept.title}
              </h2>
              <p className="mt-3 leading-7 text-slate-300">
                {concept.explanation}
              </p>
            </section>
          ))}
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Real-world example</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>A SOC alert says a workstation contacted a suspicious domain.</li>
              <li>You open a PCAP and filter DNS packets for that host.</li>
              <li>You identify the DNS query and returned IP address.</li>
              <li>You filter traffic to the returned IP and inspect the TCP flow.</li>
              <li>You document the timeline and evidence for escalation.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Packets provide ground-truth network evidence.</li>
              <li>Analysis helps validate firewall, DNS, HTTP, and TCP behavior.</li>
              <li>It supports troubleshooting, VAPT proof, and incident response.</li>
              <li>It turns raw traffic into clear findings and timelines.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">
            Practical packet analysis workflow
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            {workflow.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT engineers use packet analysis to prove reachability, inspect
              service behavior, validate clear-text risk, troubleshoot scans,
              and collect evidence for network findings.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC analysts use packet analysis to validate alerts, reconstruct
              suspicious communication, investigate DNS and HTTP activity, and
              support incident timelines.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Wireshark</li>
              <li>tcpdump</li>
              <li>tshark</li>
              <li>Zeek</li>
              <li>Network sensor PCAP exports</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              tcpdump -i any -w lab.pcap
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              tcpdump -nn host 192.168.1.10
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              tshark -r lab.pcap -Y dns
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              zeek -r lab.pcap
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Capture traffic while visiting a safe website or local lab server.</li>
            <li>Filter DNS packets and identify the queried domain.</li>
            <li>Filter TCP packets and identify the handshake.</li>
            <li>Inspect HTTP packets in a clear-text lab environment.</li>
            <li>Follow the TCP stream for one conversation.</li>
            <li>Write source, destination, protocol, timeline, and conclusion.</li>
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
            <li>Packets contain headers and payload.</li>
            <li>Ethernet has MAC addressing.</li>
            <li>IP has source and destination IPs.</li>
            <li>TCP and UDP include ports.</li>
            <li>TCP handshake is SYN, SYN-ACK, ACK.</li>
            <li>DNS packets show queries and responses.</li>
            <li>HTTP packets show methods, paths, headers, and status codes.</li>
            <li>Good analysis ends with evidence and conclusion.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
