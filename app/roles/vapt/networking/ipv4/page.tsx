const addressTypes = [
  {
    name: "Public IPv4 address",
    purpose:
      "A globally reachable address used on the internet. Public IPs are assigned by internet providers or cloud platforms.",
    examples: "8.8.8.8, 1.1.1.1",
    securityUse:
      "Used during external attack surface review, internet exposure checks, firewall validation, and cloud perimeter testing.",
  },
  {
    name: "Private IPv4 address",
    purpose:
      "An internal address used inside home, office, lab, and cloud private networks. Private addresses are not directly routed on the public internet.",
    examples: "10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16",
    securityUse:
      "Used during internal VAPT, lateral movement analysis, network segmentation review, and lab practice.",
  },
  {
    name: "Loopback address",
    purpose:
      "An address range used by a machine to talk to itself. The most common loopback address is 127.0.0.1.",
    examples: "127.0.0.1, 127.0.0.0/8",
    securityUse:
      "Useful for testing local services, understanding localhost-only exposure, and reviewing bind-address mistakes.",
  },
  {
    name: "Link-local address",
    purpose:
      "An automatically assigned address used when a device cannot get a normal address from DHCP.",
    examples: "169.254.0.0/16",
    securityUse:
      "Useful during troubleshooting when a host cannot communicate properly on the network.",
  },
];

const interviewQuestions = [
  {
    question: "What is IPv4?",
    answer:
      "IPv4 is a 32-bit addressing system used to identify devices on IP networks. It is written in dotted decimal format, such as 192.168.1.10.",
  },
  {
    question: "How many bits are in an IPv4 address?",
    answer:
      "An IPv4 address has 32 bits, usually shown as four decimal octets separated by dots.",
  },
  {
    question: "What is the difference between public and private IPv4 addresses?",
    answer:
      "Public IPv4 addresses are reachable on the internet. Private IPv4 addresses are used inside internal networks and usually access the internet through NAT.",
  },
  {
    question: "What are the private IPv4 ranges?",
    answer:
      "The private IPv4 ranges are 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16.",
  },
  {
    question: "What is a subnet mask?",
    answer:
      "A subnet mask separates the network portion and host portion of an IPv4 address. It helps devices decide whether traffic is local or must go through a router.",
  },
  {
    question: "Why is IPv4 important in VAPT?",
    answer:
      "VAPT engineers use IPv4 knowledge to identify targets, scan ranges, understand internal networks, validate segmentation, and explain reachable attack surface.",
  },
];

export default function IPv4Page() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          IPv4
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          IPv4 is the most common IP addressing system used to identify devices
          on networks. It helps systems find each other, route traffic, define
          internal and external scope, and separate networks into smaller
          segments.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">
            Simple explanation
          </h2>
          <p className="mt-4 leading-7 text-slate-300">
            An IPv4 address is like a network location for a device. It has four
            numbers separated by dots, such as 192.168.1.10. Each number is an
            octet, and the full address is 32 bits. Devices use IPv4 addresses,
            subnet masks, and gateways to decide where traffic should go.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">
            IPv4 address types
          </h2>
          <div className="mt-6 space-y-5">
            {addressTypes.map((type) => (
              <section
                key={type.name}
                className="rounded-lg border border-slate-800 bg-slate-950 p-6"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <h3 className="text-2xl font-bold text-white">
                    {type.name}
                  </h3>
                  <p className="text-sm text-cyan-300">{type.examples}</p>
                </div>
                <p className="mt-3 leading-7 text-slate-300">
                  {type.purpose}
                </p>
                <p className="mt-4 rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
                  Security use: {type.securityUse}
                </p>
              </section>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              Real-world example: office network
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>Your laptop receives 192.168.1.25 from DHCP.</li>
              <li>The subnet mask says which devices are in the same local network.</li>
              <li>The default gateway, such as 192.168.1.1, sends traffic outside the network.</li>
              <li>NAT translates your private address to a public address for internet access.</li>
              <li>A firewall decides which inbound and outbound connections are allowed.</li>
            </ol>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              Why it is important
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>IPv4 defines which systems can communicate with each other.</li>
              <li>It helps testers understand scope, ranges, hosts, and gateways.</li>
              <li>It is required for scanning, firewall testing, and packet analysis.</li>
              <li>It supports subnetting, routing, NAT, and segmentation concepts.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT engineers use IPv4 to define scan targets, identify live
              hosts, understand private and public exposure, test firewall
              reachability, and validate network segmentation.
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC analysts use IPv4 addresses to investigate alerts, identify
              source and destination systems, correlate logs, track suspicious
              connections, and distinguish internal from external traffic.
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Nmap</li>
              <li>Wireshark</li>
              <li>tcpdump</li>
              <li>ipconfig or ip addr</li>
              <li>ping, traceroute, and route</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands to know</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ipconfig
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ip addr
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ping 192.168.1.1
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              traceroute 8.8.8.8
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sn 192.168.1.0/24
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sV 192.168.1.10
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Check your own IPv4 address, subnet mask, and default gateway.</li>
            <li>Identify whether your address is public, private, or loopback.</li>
            <li>Ping your default gateway to confirm local connectivity.</li>
            <li>Run a ping sweep or Nmap host discovery on a legal lab subnet.</li>
            <li>Capture the traffic in Wireshark and identify source and destination IPs.</li>
            <li>Write a short note explaining which hosts were reachable and why.</li>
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
            <li>IPv4 is 32-bit addressing.</li>
            <li>Format: four octets, such as 192.168.1.10.</li>
            <li>Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.</li>
            <li>Loopback: 127.0.0.0/8, commonly 127.0.0.1.</li>
            <li>Link-local: 169.254.0.0/16.</li>
            <li>Subnet mask separates network and host portions.</li>
            <li>Default gateway routes traffic outside the local network.</li>
            <li>NAT lets private IPv4 hosts access the public internet.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
