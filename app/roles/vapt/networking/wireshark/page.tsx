const wiresharkSkills = [
  {
    title: "Interface capture",
    explanation:
      "Choose the active network interface, start capture, and save packets in a PCAP file for later review.",
  },
  {
    title: "Filters",
    explanation:
      "Use display filters such as dns, http, tcp.port == 443, ip.addr == 192.168.1.10, and tcp.flags.syn == 1.",
  },
  {
    title: "Follow TCP stream",
    explanation:
      "Rebuild a single TCP conversation to understand request and response flow in clear-text protocols or lab traffic.",
  },
  {
    title: "Practical packet analysis",
    explanation:
      "Move from broad capture to protocol filters, conversations, endpoints, streams, and suspicious patterns.",
  },
];

const interviewQuestions = [
  {
    question: "What is Wireshark?",
    answer:
      "Wireshark is a packet analysis tool used to capture, inspect, filter, and understand network traffic.",
  },
  {
    question: "What is a display filter?",
    answer:
      "A display filter hides packets that do not match the expression, such as dns or tcp.port == 80, without deleting packets from the capture.",
  },
  {
    question: "How do you identify a TCP handshake in Wireshark?",
    answer:
      "Look for SYN, SYN-ACK, and ACK packets between the same client and server endpoints.",
  },
  {
    question: "How can Wireshark help with DNS analysis?",
    answer:
      "It can show DNS queries, responses, record types, response codes, resolver IPs, and suspicious domains.",
  },
  {
    question: "Why is Follow TCP Stream useful?",
    answer:
      "It reconstructs a conversation so analysts can quickly read the flow of a clear-text protocol or lab request-response exchange.",
  },
];

export default function WiresharkPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Wireshark
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          Wireshark is a packet analyzer used to capture and inspect network
          traffic. It helps VAPT engineers and SOC analysts understand what is
          really happening on the wire.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            Wireshark records packets from a network interface and lets you
            inspect protocols, endpoints, conversations, DNS packets, TCP
            handshakes, HTTP requests, and packet-level evidence.
          </p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          {wiresharkSkills.map((skill) => (
            <section
              key={skill.title}
              className="rounded-lg border border-slate-800 bg-slate-950 p-6"
            >
              <h2 className="text-2xl font-bold text-white">{skill.title}</h2>
              <p className="mt-3 leading-7 text-slate-300">
                {skill.explanation}
              </p>
            </section>
          ))}
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Real-world example</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>A user reports a website is slow.</li>
              <li>You capture traffic on the active interface.</li>
              <li>You filter DNS to check name resolution time.</li>
              <li>You filter TCP to inspect handshake and retransmissions.</li>
              <li>You follow an HTTP stream in a lab to review request flow.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>It proves what traffic actually crossed the network.</li>
              <li>It helps troubleshoot DNS, TCP, HTTP, and firewall issues.</li>
              <li>It provides evidence for reports and incident timelines.</li>
              <li>It trains analysts to understand protocols deeply.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT engineers use Wireshark to validate traffic flow, inspect
              clear-text protocols in labs, confirm firewall behavior, and
              capture evidence for network findings.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC analysts use packet captures to investigate alerts, malware
              traffic, DNS activity, suspicious connections, and unusual
              protocol behavior.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Wireshark</li>
              <li>tcpdump</li>
              <li>tshark</li>
              <li>Nmap for generating lab traffic</li>
              <li>Browser or curl for HTTP analysis</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              tcpdump -i any -w capture.pcap
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              tshark -r capture.pcap -Y dns
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              tshark -r capture.pcap -Y http
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              {"tshark -r capture.pcap -Y \"tcp.flags.syn == 1\""}
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Start capture on your active interface.</li>
            <li>Visit a safe website or local lab web server.</li>
            <li>Filter DNS packets and identify query and response.</li>
            <li>Filter TCP and find the three-way handshake.</li>
            <li>Use Follow TCP Stream on a clear-text lab HTTP request.</li>
            <li>Write a short packet analysis summary.</li>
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
            <li>Capture starts from a selected interface.</li>
            <li>dns filter shows DNS packets.</li>
            <li>http filter shows clear-text HTTP.</li>
            <li>tcp.port == 443 filters HTTPS TCP traffic.</li>
            <li>SYN, SYN-ACK, ACK form TCP handshake.</li>
            <li>Follow TCP Stream rebuilds one conversation.</li>
            <li>Display filters do not delete packets.</li>
            <li>PCAP files preserve packet evidence.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
