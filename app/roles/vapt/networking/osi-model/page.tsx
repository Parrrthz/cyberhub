const layers = [
  {
    number: 7,
    name: "Application",
    job: "Provides network services directly used by applications.",
    protocols: "HTTP, HTTPS, DNS, FTP, SMTP, SSH",
    devices: "Web servers, DNS servers, application gateways",
    securityUse: "Web testing, API testing, DNS analysis, and application-layer firewall review.",
  },
  {
    number: 6,
    name: "Presentation",
    job: "Handles data format, encryption, compression, and encoding.",
    protocols: "TLS, SSL, JPEG, JSON, XML",
    devices: "TLS terminators, proxies, application gateways",
    securityUse: "TLS configuration review, certificate issues, and encoding-related bugs.",
  },
  {
    number: 5,
    name: "Session",
    job: "Manages sessions and communication state between systems.",
    protocols: "NetBIOS, RPC, session handling concepts",
    devices: "Session-aware gateways and application services",
    securityUse: "Session timeout, session fixation, and authentication flow analysis.",
  },
  {
    number: 4,
    name: "Transport",
    job: "Provides end-to-end communication using ports and transport behavior.",
    protocols: "TCP, UDP",
    devices: "Load balancers, firewalls, port filters",
    securityUse: "Port scanning, service exposure, TCP handshake analysis, and UDP testing.",
  },
  {
    number: 3,
    name: "Network",
    job: "Moves packets between networks using logical addressing.",
    protocols: "IPv4, IPv6, ICMP, IPsec",
    devices: "Routers, layer 3 switches, firewalls",
    securityUse: "Routing review, network reachability, ICMP analysis, and segmentation testing.",
  },
  {
    number: 2,
    name: "Data Link",
    job: "Handles local network delivery using MAC addresses and frames.",
    protocols: "Ethernet, ARP, VLAN, STP",
    devices: "Switches, bridges, wireless access points",
    securityUse: "ARP analysis, VLAN review, switch security, and local network attacks in labs.",
  },
  {
    number: 1,
    name: "Physical",
    job: "Transmits raw bits over cables, radio, fiber, or electrical signals.",
    protocols: "Ethernet physical standards, Wi-Fi radio concepts",
    devices: "Cables, hubs, repeaters, network cards",
    securityUse: "Physical access risk, rogue devices, cable exposure, and wireless signal concerns.",
  },
];

const interviewQuestions = [
  {
    question: "What is the OSI model?",
    answer:
      "The OSI model is a seven-layer framework used to understand how data moves from one device to another across a network.",
  },
  {
    question: "Which OSI layer uses IP addresses?",
    answer:
      "Layer 3, the Network layer, uses IP addresses for routing packets between networks.",
  },
  {
    question: "Which OSI layer uses MAC addresses?",
    answer:
      "Layer 2, the Data Link layer, uses MAC addresses for local network communication.",
  },
  {
    question: "Which layer does TCP work on?",
    answer:
      "TCP works at Layer 4, the Transport layer. It provides reliable communication using ports and connection tracking.",
  },
  {
    question: "Why is OSI useful in VAPT?",
    answer:
      "It helps testers organize findings by layer, understand where controls exist, and explain network or application issues clearly.",
  },
];

export default function OSIModelPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          OSI Model
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          The OSI Model is a conceptual framework that explains network
          communication in seven layers. It helps learners understand where
          protocols, devices, security controls, and vulnerabilities fit during
          real communication.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">
            Simple explanation
          </h2>
          <p className="mt-4 leading-7 text-slate-300">
            When one system talks to another, data is prepared by the upper
            layers, broken into smaller units, addressed, sent through the
            network, and rebuilt on the receiving side. The OSI model gives a
            clean mental map for that process.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">7 layers of OSI</h2>
          <div className="mt-6 space-y-5">
            {layers.map((layer) => (
              <section
                key={layer.number}
                className="rounded-lg border border-slate-800 bg-slate-950 p-6"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <h3 className="text-2xl font-bold text-white">
                    Layer {layer.number}: {layer.name}
                  </h3>
                  <p className="text-sm text-cyan-300">{layer.protocols}</p>
                </div>
                <p className="mt-3 leading-7 text-slate-300">{layer.job}</p>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <p className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
                    Devices: {layer.devices}
                  </p>
                  <p className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
                    Security use: {layer.securityUse}
                  </p>
                </div>
              </section>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              Real-world example: opening google.com
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>The browser creates an HTTPS request at the application layer.</li>
              <li>DNS resolves the domain name to an IP address.</li>
              <li>TLS helps encrypt the session before sensitive data is sent.</li>
              <li>TCP creates a connection to port 443.</li>
              <li>IP routes packets toward the destination network.</li>
              <li>Ethernet or Wi-Fi handles local frame delivery.</li>
              <li>The physical layer carries signals through cable, fiber, or radio.</li>
            </ol>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              Why it is important
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>It makes troubleshooting easier by separating problems by layer.</li>
              <li>It helps explain where devices like switches, routers, and firewalls work.</li>
              <li>It supports packet analysis by connecting traffic behavior to protocols.</li>
              <li>It gives interview answers a clear structure.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT engineers use the OSI model to understand scan results,
              firewall filtering, exposed ports, TLS issues, web application
              behavior, and network segmentation weaknesses.
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC analysts use it to analyze alerts, network logs, DNS traffic,
              firewall events, proxy records, and packet captures during
              incident triage.
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Wireshark</li>
              <li>tcpdump</li>
              <li>Nmap</li>
              <li>ping, traceroute, nslookup, and dig</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands to know</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ping example.com
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              traceroute example.com
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nslookup example.com
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sV 192.168.1.10
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Open Wireshark and start a capture on your active network interface.</li>
            <li>Visit a safe website in your browser.</li>
            <li>Filter DNS traffic and identify the domain lookup.</li>
            <li>Filter TCP traffic and identify the three-way handshake.</li>
            <li>Write which OSI layers were visible in your capture.</li>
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
          <h2 className="text-2xl font-bold text-white">
            Cheat sheet / quick revision
          </h2>
          <ul className="mt-4 grid gap-2 text-slate-200 md:grid-cols-2">
            <li>Layer 7: Application - HTTP, DNS, FTP</li>
            <li>Layer 6: Presentation - TLS, encryption, encoding</li>
            <li>Layer 5: Session - session setup and state</li>
            <li>Layer 4: Transport - TCP, UDP, ports</li>
            <li>Layer 3: Network - IP, routing, ICMP</li>
            <li>Layer 2: Data Link - MAC, ARP, VLAN, switching</li>
            <li>Layer 1: Physical - cables, radio, signals</li>
            <li>Security shortcut: map every issue to the layer where it appears.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
