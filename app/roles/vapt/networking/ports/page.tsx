const importantPorts = [
  "20 FTP Data",
  "21 FTP Control",
  "22 SSH",
  "23 Telnet",
  "25 SMTP",
  "53 DNS",
  "67 DHCP Server",
  "68 DHCP Client",
  "69 TFTP",
  "80 HTTP",
  "110 POP3",
  "123 NTP",
  "135 MS RPC",
  "137 NetBIOS Name",
  "138 NetBIOS Datagram",
  "139 NetBIOS Session",
  "143 IMAP",
  "161 SNMP",
  "162 SNMP Trap",
  "389 LDAP",
  "443 HTTPS",
  "445 SMB",
  "3389 RDP",
  "8080 Alternate HTTP",
];

const portTypes = [
  {
    title: "Well-known ports",
    range: "0-1023",
    explanation:
      "Common service ports assigned for major protocols such as HTTP, HTTPS, DNS, SSH, and SMTP.",
  },
  {
    title: "Registered ports",
    range: "1024-49151",
    explanation:
      "Ports commonly registered by applications and vendors for specific services.",
  },
  {
    title: "Dynamic or ephemeral ports",
    range: "49152-65535",
    explanation:
      "Temporary client-side ports used for outbound connections and short-lived sessions.",
  },
];

const interviewQuestions = [
  {
    question: "What are ports?",
    answer:
      "Ports are logical numbers used with TCP or UDP to identify services and application conversations on a host.",
  },
  {
    question: "What is the difference between TCP and UDP ports?",
    answer:
      "TCP ports use connection-oriented communication with reliability. UDP ports are connectionless and often used for faster or simpler protocols.",
  },
  {
    question: "Which ports are commonly checked during VAPT?",
    answer:
      "Common ports include 21, 22, 23, 25, 53, 80, 135, 139, 161, 389, 443, 445, 3389, and 8080, depending on scope.",
  },
  {
    question: "Why is port scanning useful?",
    answer:
      "Port scanning identifies reachable services, exposed attack surface, possible misconfigurations, and targets for deeper validation.",
  },
  {
    question: "What does filtered mean in Nmap?",
    answer:
      "Filtered usually means Nmap cannot determine whether the port is open because a firewall or filtering device is blocking probes or responses.",
  },
];

export default function PortsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Ports
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          Ports identify services running on a host. In VAPT, ports are one of
          the first clues about what technology is exposed, what should be
          tested, and what may need to be restricted.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            An IP address identifies a system, and a port identifies a service
            on that system. For example, 192.168.1.10:443 means the host
            192.168.1.10 is offering a service on port 443, usually HTTPS.
          </p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-3">
          {portTypes.map((type) => (
            <section
              key={type.title}
              className="rounded-lg border border-slate-800 bg-slate-950 p-6"
            >
              <p className="text-sm text-cyan-300">{type.range}</p>
              <h2 className="mt-2 text-2xl font-bold text-white">
                {type.title}
              </h2>
              <p className="mt-3 leading-7 text-slate-300">
                {type.explanation}
              </p>
            </section>
          ))}
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Important ports</h2>
          <div className="mt-4 grid gap-2 text-sm text-slate-300 sm:grid-cols-2 lg:grid-cols-3">
            {importantPorts.map((port) => (
              <p
                key={port}
                className="rounded-md border border-slate-800 bg-slate-900 p-3"
              >
                {port}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              Real-world example
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>A web server exposes ports 80 and 443 for a public website.</li>
              <li>SSH on port 22 should be restricted to admins or VPN users.</li>
              <li>SMB on port 445 should not be exposed to the internet.</li>
              <li>RDP on port 3389 requires strong controls and monitoring.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Ports reveal reachable services and possible attack surface.</li>
              <li>Unexpected open ports often indicate misconfiguration.</li>
              <li>Port state helps understand firewall behavior.</li>
              <li>Service versions guide safe vulnerability validation.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Port scanning helps VAPT engineers discover services, prioritize
              testing, identify risky exposure, and confirm whether firewall
              rules match the intended design.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC analysts use ports to understand alerts, spot unusual
              connections, identify protocols, and detect scanning or lateral
              movement attempts.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Nmap</li>
              <li>Netcat</li>
              <li>Wireshark</li>
              <li>tcpdump</li>
              <li>Firewall logs and SIEM queries</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sS 192.168.1.10
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sV -p 22,80,443 192.168.1.10
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sU -p 53,67,68,161 192.168.1.10
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nc -vz 192.168.1.10 443
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Scan a legal lab host with a default TCP scan.</li>
            <li>Run service detection on discovered open ports.</li>
            <li>Run a targeted UDP scan for DNS or SNMP in a lab only.</li>
            <li>Capture one TCP connection in Wireshark.</li>
            <li>Write which ports are expected and which need investigation.</li>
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
            <li>Ports identify services on hosts.</li>
            <li>0-1023 are well-known ports.</li>
            <li>1024-49151 are registered ports.</li>
            <li>49152-65535 are dynamic or ephemeral ports.</li>
            <li>TCP is reliable and connection-oriented.</li>
            <li>UDP is connectionless and often faster.</li>
            <li>443 is HTTPS, 22 is SSH, 53 is DNS.</li>
            <li>445 and 3389 require careful exposure review.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
