const tcpIpLayers = [
  {
    name: "Application Layer",
    mapsTo: "OSI layers 5, 6, and 7",
    purpose:
      "Provides network services used by applications and users, such as web browsing, name resolution, email, and file transfer.",
    protocols: "HTTP, HTTPS, DNS, SSH, FTP, SMTP, IMAP, DHCP",
    securityUse:
      "Web testing, DNS review, API testing, authentication analysis, and proxy log investigation.",
  },
  {
    name: "Transport Layer",
    mapsTo: "OSI layer 4",
    purpose:
      "Controls host-to-host communication using ports, reliability, sequencing, and connection behavior.",
    protocols: "TCP, UDP",
    securityUse:
      "Port scanning, service exposure review, firewall testing, TCP handshake analysis, and UDP service checks.",
  },
  {
    name: "Internet Layer",
    mapsTo: "OSI layer 3",
    purpose:
      "Moves packets between networks using logical addressing and routing.",
    protocols: "IPv4, IPv6, ICMP, IPsec",
    securityUse:
      "Reachability testing, ICMP analysis, routing review, segmentation validation, and VPN troubleshooting.",
  },
  {
    name: "Network Access Layer",
    mapsTo: "OSI layers 1 and 2",
    purpose:
      "Handles local network delivery through physical media, frames, MAC addresses, ARP, and switching.",
    protocols: "Ethernet, Wi-Fi, ARP, VLAN",
    securityUse:
      "Local network analysis, ARP review, VLAN assessment, packet capture, and rogue device investigation.",
  },
];

const interviewQuestions = [
  {
    question: "What is the TCP/IP model?",
    answer:
      "The TCP/IP model is the practical networking model used by the internet. It explains how applications create data, transport protocols move it, IP routes it, and local networks deliver it.",
  },
  {
    question: "How many layers are in the TCP/IP model?",
    answer:
      "The common TCP/IP model has four layers: Application, Transport, Internet, and Network Access.",
  },
  {
    question: "What is the difference between TCP/IP and OSI?",
    answer:
      "OSI is a seven-layer reference model used for learning and troubleshooting. TCP/IP is the practical protocol model used by real internet communication.",
  },
  {
    question: "Which TCP/IP layer contains TCP and UDP?",
    answer:
      "TCP and UDP belong to the Transport layer. They use ports to identify services and application conversations.",
  },
  {
    question: "Which TCP/IP layer contains IP and ICMP?",
    answer:
      "IP and ICMP belong to the Internet layer. IP handles addressing and routing, while ICMP supports diagnostics and error messages.",
  },
  {
    question: "Why is TCP/IP important for VAPT?",
    answer:
      "VAPT engineers use TCP/IP knowledge to scan ports, understand services, validate reachability, analyze packets, and explain network-based findings.",
  },
];

export default function TCPIPPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          TCP/IP Model
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          The TCP/IP model explains how real internet communication works. It
          shows how application data becomes transport segments, then IP
          packets, then local network frames that travel across cables,
          switches, routers, and wireless networks.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">
            Simple explanation
          </h2>
          <p className="mt-4 leading-7 text-slate-300">
            When you open a website, the application layer creates the request,
            the transport layer uses TCP or UDP ports, the internet layer uses
            IP addresses to route traffic, and the network access layer delivers
            frames on the local network. This layered flow is the base of most
            practical networking, VAPT, SOC, and cloud security work.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">
            TCP/IP layers
          </h2>
          <div className="mt-6 space-y-5">
            {tcpIpLayers.map((layer) => (
              <section
                key={layer.name}
                className="rounded-lg border border-slate-800 bg-slate-950 p-6"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <h3 className="text-2xl font-bold text-white">
                    {layer.name}
                  </h3>
                  <p className="text-sm text-cyan-300">{layer.mapsTo}</p>
                </div>
                <p className="mt-3 leading-7 text-slate-300">
                  {layer.purpose}
                </p>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <p className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
                    Protocols: {layer.protocols}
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
              Real-world example: opening a website
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>The browser creates an HTTPS request at the application layer.</li>
              <li>DNS helps find the IP address for the domain name.</li>
              <li>TCP creates a connection to destination port 443.</li>
              <li>IP routes packets from your device toward the web server.</li>
              <li>Your local network sends frames to the default gateway.</li>
              <li>The server replies, and each layer rebuilds the data for the browser.</li>
            </ol>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              Why it is important
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>It explains how real internet traffic is structured.</li>
              <li>It helps interpret Nmap, firewall, proxy, and packet capture results.</li>
              <li>It connects ports, protocols, IP addresses, and local delivery.</li>
              <li>It gives a practical base for VAPT, SOC, cloud, and network security.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT engineers use TCP/IP to discover open ports, understand
              exposed services, validate firewall behavior, test reachability,
              and explain why a service is or is not accessible from a given
              network.
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC analysts use TCP/IP to read network alerts, understand source
              and destination IPs, review ports, inspect DNS activity, and
              investigate suspicious traffic patterns.
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Nmap</li>
              <li>Wireshark</li>
              <li>tcpdump</li>
              <li>Netcat</li>
              <li>ping, traceroute, nslookup, and dig</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands to know</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ping 8.8.8.8
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              traceroute example.com
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nslookup example.com
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sS -sV 192.168.1.10
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              tcpdump -i any host 192.168.1.10
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nc -vz 192.168.1.10 443
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Start Wireshark and capture traffic on your active interface.</li>
            <li>Open a safe website in your browser.</li>
            <li>Filter DNS traffic and identify the domain lookup.</li>
            <li>Filter TCP traffic and find the three-way handshake to port 443.</li>
            <li>Run an Nmap version scan against a legal lab host.</li>
            <li>Write which TCP/IP layer each observation belongs to.</li>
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
            <li>Application: HTTP, HTTPS, DNS, SSH, DHCP</li>
            <li>Transport: TCP, UDP, ports, reliability</li>
            <li>Internet: IPv4, IPv6, ICMP, routing</li>
            <li>Network Access: Ethernet, Wi-Fi, ARP, VLAN</li>
            <li>TCP is reliable and connection-oriented.</li>
            <li>UDP is connectionless and often faster.</li>
            <li>IP addresses identify hosts across networks.</li>
            <li>Ports identify services on a host.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
