import Link from "next/link";

const topics = [
  {
    title: "OSI Model",
    href: "/roles/vapt/networking/osi-model",
    summary: "7 layers, protocols, devices, packet analysis, and VAPT relevance.",
  },
  {
    title: "TCP/IP Model",
    href: "/roles/vapt/networking/tcp-ip",
    summary: "Internet protocol suite, encapsulation, and real traffic flow.",
  },
  {
    title: "IPv4",
    href: "/roles/vapt/networking/ipv4",
    summary: "Addressing, private ranges, public IPs, and host identification.",
  },
  {
    title: "IPv6",
    href: "/roles/vapt/networking/ipv6",
    summary: "Modern addressing, notation, and security considerations.",
  },
  {
    title: "Subnetting",
    href: "/roles/vapt/networking/subnetting",
    summary: "Network sizing, host ranges, masks, and segmentation basics.",
  },
  {
    title: "CIDR",
    href: "/roles/vapt/networking/cidr",
    summary: "Prefix notation used in routing, cloud rules, and firewall scopes.",
  },
  {
    title: "Ports",
    href: "/roles/vapt/networking/ports",
    summary: "TCP/UDP ports, common services, scanning, and exposure analysis.",
  },
  {
    title: "DNS",
    href: "/roles/vapt/networking/dns",
    summary: "Name resolution, records, recon, tunneling risks, and troubleshooting.",
  },
  {
    title: "DHCP",
    href: "/roles/vapt/networking/dhcp",
    summary: "Automatic addressing, leases, gateway assignment, and rogue DHCP risks.",
  },
  {
    title: "NAT",
    href: "/roles/vapt/networking/nat",
    summary: "Private to public translation, port forwarding, and testing impact.",
  },
  {
    title: "Routing",
    href: "/roles/vapt/networking/routing",
    summary: "How packets move between networks and where filtering can happen.",
  },
  {
    title: "Switching",
    href: "/roles/vapt/networking/switching",
    summary: "Layer 2 forwarding, MAC tables, VLANs, and local network behavior.",
  },
  {
    title: "VLAN",
    href: "/roles/vapt/networking/vlan",
    summary: "Network segmentation, trunking basics, and isolation mistakes.",
  },
  {
    title: "VPN",
    href: "/roles/vapt/networking/vpn",
    summary: "Encrypted tunnels, remote access, split tunneling, and assessment scope.",
  },
  {
    title: "Proxy",
    href: "/roles/vapt/networking/proxy",
    summary: "Traffic forwarding, interception, logs, and web testing workflows.",
  },
  {
    title: "Firewall",
    href: "/roles/vapt/networking/firewall",
    summary: "Rules, allow/deny logic, stateful filtering, and misconfigurations.",
  },
  {
    title: "IDS",
    href: "/roles/vapt/networking/ids",
    summary: "Detection systems, signatures, alerts, and network monitoring.",
  },
  {
    title: "IPS",
    href: "/roles/vapt/networking/ips",
    summary: "Inline prevention, blocking behavior, tuning, and false positives.",
  },
  {
    title: "Wireshark",
    href: "/roles/vapt/networking/wireshark",
    summary: "Packet capture, filters, conversations, and protocol inspection.",
  },
  {
    title: "Packet Analysis",
    href: "/roles/vapt/networking/packet-analysis",
    summary: "TCP handshakes, DNS lookups, HTTP flows, and suspicious patterns.",
  },
  {
    title: "Interview Questions",
    href: "/roles/vapt/networking/interview-questions",
    summary: "Common networking questions asked in VAPT and SOC interviews.",
  },
  {
    title: "Labs",
    href: "/roles/vapt/networking/labs",
    summary: "Practice Nmap, Wireshark, DNS, ports, and packet analysis safely.",
  },
];

export default function NetworkingPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          VAPT module
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Networking for VAPT
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          Networking is the base layer of cybersecurity. VAPT engineers use it
          to discover services, understand exposure, analyze packets, explain
          firewall behavior, and test systems safely within scope.
        </p>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">Topics covered</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {topics.map((topic) =>
              topic.href ? (
                <Link
                  key={topic.title}
                  href={topic.href}
                  className="block rounded-lg border border-slate-800 bg-slate-950 p-5 transition hover:border-cyan-500 hover:bg-slate-900"
                >
                  <h3 className="text-xl font-bold text-white">{topic.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {topic.summary}
                  </p>
                </Link>
              ) : (
                <article
                  key={topic.title}
                  className="rounded-lg border border-slate-800 bg-slate-950 p-5"
                >
                  <h3 className="text-xl font-bold text-white">{topic.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {topic.summary}
                  </p>
                </article>
              ),
            )}
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              Why it matters in VAPT
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Identify hosts, ports, services, and exposed attack surface.</li>
              <li>Understand firewall, routing, NAT, and segmentation behavior.</li>
              <li>Verify whether findings are reachable from the tested network.</li>
              <li>Explain technical risk clearly in reports and interviews.</li>
            </ul>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Nmap for host and port discovery</li>
              <li>Wireshark and tcpdump for packet analysis</li>
              <li>Netcat for connection testing</li>
              <li>nslookup, dig, ping, and traceroute for troubleshooting</li>
            </ul>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Practice labs</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Scan a local lab VM and document open ports.</li>
              <li>Capture DNS and TCP handshake traffic in Wireshark.</li>
              <li>Compare TCP and UDP behavior using safe test services.</li>
              <li>Draw a small network and mark firewall inspection points.</li>
            </ul>
          </div>
        </section>
      </section>
    </main>
  );
}
