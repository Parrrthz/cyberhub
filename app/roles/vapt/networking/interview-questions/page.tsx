const questions = [
  ["What is the OSI model?", "A seven-layer reference model used to understand network communication."],
  ["Name the OSI layers.", "Physical, Data Link, Network, Transport, Session, Presentation, Application."],
  ["Which OSI layer uses IP addresses?", "Layer 3, the Network layer."],
  ["Which OSI layer uses MAC addresses?", "Layer 2, the Data Link layer."],
  ["Which OSI layer uses TCP and UDP?", "Layer 4, the Transport layer."],
  ["What is the TCP/IP model?", "A practical internet communication model with Application, Transport, Internet, and Network Access layers."],
  ["How is TCP/IP different from OSI?", "OSI is a reference model; TCP/IP maps more directly to real internet protocols."],
  ["What is IPv4?", "A 32-bit addressing system written in dotted decimal format."],
  ["What is IPv6?", "A 128-bit addressing system introduced to solve IPv4 exhaustion."],
  ["What is a private IPv4 address?", "An internal address not directly routed on the internet, such as 10.0.0.0/8."],
  ["What are private IPv4 ranges?", "10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16."],
  ["What is subnetting?", "Dividing a larger network into smaller logical networks."],
  ["What is CIDR?", "Classless Inter-Domain Routing notation such as 192.168.1.0/24."],
  ["What does /24 mean?", "The first 24 bits are network bits, commonly 255.255.255.0."],
  ["What is a subnet mask?", "A value that separates network and host portions of an IP address."],
  ["What is a network ID?", "The first address in a subnet that identifies the network."],
  ["What is a broadcast ID?", "The last address in an IPv4 subnet used to reach all hosts in that subnet."],
  ["What is DNS?", "The Domain Name System translates names to records such as IP addresses."],
  ["What is an A record?", "A DNS record that maps a name to an IPv4 address."],
  ["What is an AAAA record?", "A DNS record that maps a name to an IPv6 address."],
  ["What is an MX record?", "A DNS record that identifies mail servers for a domain."],
  ["What is a TXT record?", "A DNS record used for text values like SPF, DKIM, DMARC, and verification."],
  ["What is recursive DNS?", "A resolver performs the lookup work and returns the final answer to the client."],
  ["What is DHCP?", "Dynamic Host Configuration Protocol automatically assigns IP configuration."],
  ["What is DORA?", "Discover, Offer, Request, Acknowledge: the DHCP lease process."],
  ["What is a DHCP scope?", "A pool of addresses and options a DHCP server can lease to clients."],
  ["What is DHCP lease time?", "How long a client can use an assigned IP before renewal."],
  ["What is NAT?", "Network Address Translation changes address information between networks."],
  ["What is PAT?", "Port Address Translation lets many internal hosts share one public IP using ports."],
  ["What is a firewall?", "A control that allows, denies, or inspects traffic based on rules and context."],
  ["What is a stateful firewall?", "A firewall that tracks connection state and allows related return traffic."],
  ["What is a WAF?", "A Web Application Firewall that inspects HTTP/HTTPS traffic for web attacks."],
  ["What is routing?", "Forwarding packets between networks using route tables and next-hop decisions."],
  ["What is a static route?", "A manually configured route."],
  ["What is dynamic routing?", "Routing learned automatically through protocols such as RIP, OSPF, or EIGRP."],
  ["What is OSPF?", "A link-state dynamic routing protocol commonly used inside enterprises."],
  ["What is traceroute?", "A tool that shows the hop path traffic takes toward a destination."],
  ["What is switching?", "Forwarding frames inside a local network using MAC addresses."],
  ["What is a MAC address table?", "A switch table mapping MAC addresses to switch ports."],
  ["What is a VLAN?", "A logical network segment used to separate traffic on switches."],
  ["What is trunking?", "Carrying traffic for multiple VLANs over one link."],
  ["What is STP?", "Spanning Tree Protocol helps prevent switching loops."],
  ["What is port security?", "A switch feature that limits allowed MAC addresses on a port."],
  ["What is a VPN?", "An encrypted tunnel used for secure remote or site-to-site connectivity."],
  ["What is a site-to-site VPN?", "A VPN connecting two networks."],
  ["What is remote access VPN?", "A VPN connecting an individual user to an internal network."],
  ["What is a proxy?", "An intermediary that forwards traffic between clients and servers."],
  ["What is a forward proxy?", "A proxy that represents clients accessing external services."],
  ["What is a reverse proxy?", "A proxy that represents backend servers to inbound clients."],
  ["Why is Burp Suite proxy used?", "To intercept, inspect, modify, and replay web or API requests during authorized testing."],
  ["What is Wireshark?", "A packet analyzer used to capture and inspect network traffic."],
  ["What is a display filter in Wireshark?", "A filter that shows only matching packets without deleting capture data."],
  ["How do you identify a TCP handshake?", "Look for SYN, SYN-ACK, and ACK packets."],
  ["Why are DNS packets useful?", "They reveal domain lookups, resolver behavior, and suspicious domain activity."],
  ["What is IDS?", "An Intrusion Detection System that alerts on suspicious activity."],
  ["What is IPS?", "An Intrusion Prevention System that can block suspicious activity."],
  ["What is the difference between IDS and IPS?", "IDS detects and alerts; IPS can actively prevent or block."],
];

export default function NetworkingInterviewQuestionsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Networking Interview Questions
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          This page collects short, interview-ready answers for networking
          topics used in VAPT, SOC, and entry-level cybersecurity roles.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            Networking interviews test whether you understand how systems
            communicate, how to troubleshoot traffic, and how networking
            concepts connect to real security work.
          </p>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Real-world example</h2>
            <p className="mt-4 leading-7 text-slate-300">
              In a VAPT interview, you may be asked to explain an Nmap result.
              A strong answer connects IP address, port, protocol, service,
              firewall behavior, DNS name, and business risk.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Networking is required for VAPT, SOC, cloud, and blue team roles.</li>
              <li>Good answers show practical understanding, not memorization.</li>
              <li>Interviewers often ask follow-up questions from real tools.</li>
              <li>Short answers help with fast revision before interviews.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT candidates should explain scanning, DNS, ports, segmentation,
              routing, packet analysis, and how findings become report evidence.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC candidates should explain logs, source and destination IPs,
              ports, DNS activity, firewall events, VPN logs, and packet capture.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Nmap</li>
              <li>Wireshark</li>
              <li>tcpdump</li>
              <li>nslookup, dig, traceroute</li>
              <li>Firewall, proxy, VPN, IDS, and SIEM logs</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands to revise</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sV 192.168.1.10
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              dig example.com A
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              traceroute example.com
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              tcpdump -i any -w interview.pcap
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Pick 10 questions from below.</li>
            <li>Answer each in one sentence.</li>
            <li>Add one practical tool example for each answer.</li>
            <li>Record yourself explaining two answers out loud.</li>
            <li>Rewrite weak answers with clearer technical evidence.</li>
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">
            50+ interview questions and short answers
          </h2>
          <div className="mt-6 space-y-5">
            {questions.map(([question, answer], index) => (
              <article
                key={question}
                className="rounded-lg border border-slate-800 bg-slate-950 p-6"
              >
                <p className="text-sm text-cyan-300">Question {index + 1}</p>
                <h3 className="mt-2 text-xl font-bold text-white">
                  {question}
                </h3>
                <p className="mt-3 leading-7 text-slate-300">{answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-cyan-900 bg-cyan-950/30 p-6">
          <h2 className="text-2xl font-bold text-white">Cheat sheet</h2>
          <ul className="mt-4 grid gap-2 text-slate-200 md:grid-cols-2">
            <li>Use simple definitions first.</li>
            <li>Add a tool example when possible.</li>
            <li>Connect networking concepts to security impact.</li>
            <li>Know OSI, TCP/IP, IP, DNS, DHCP, NAT, firewall, and VPN basics.</li>
            <li>Explain Nmap output clearly.</li>
            <li>Use Wireshark examples for packet analysis questions.</li>
            <li>For SOC, mention logs and alert triage.</li>
            <li>For VAPT, mention scope, evidence, and remediation.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
