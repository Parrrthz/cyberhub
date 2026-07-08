const subnetExamples = [
  {
    cidr: "/24",
    mask: "255.255.255.0",
    blockSize: "256 addresses",
    usableHosts: "254 usable hosts",
    example:
      "192.168.1.0/24 has network ID 192.168.1.0, host range 192.168.1.1 to 192.168.1.254, and broadcast ID 192.168.1.255.",
  },
  {
    cidr: "/25",
    mask: "255.255.255.128",
    blockSize: "128 addresses",
    usableHosts: "126 usable hosts",
    example:
      "192.168.1.0/25 has network ID 192.168.1.0, host range 192.168.1.1 to 192.168.1.126, and broadcast ID 192.168.1.127.",
  },
  {
    cidr: "/26",
    mask: "255.255.255.192",
    blockSize: "64 addresses",
    usableHosts: "62 usable hosts",
    example:
      "192.168.1.0/26 has network ID 192.168.1.0, host range 192.168.1.1 to 192.168.1.62, and broadcast ID 192.168.1.63.",
  },
  {
    cidr: "/27",
    mask: "255.255.255.224",
    blockSize: "32 addresses",
    usableHosts: "30 usable hosts",
    example:
      "192.168.1.0/27 has network ID 192.168.1.0, host range 192.168.1.1 to 192.168.1.30, and broadcast ID 192.168.1.31.",
  },
];

const keyTerms = [
  {
    title: "Network ID",
    explanation:
      "The first address in a subnet. It identifies the subnet itself and is not assigned to a normal host.",
  },
  {
    title: "Broadcast ID",
    explanation:
      "The last address in a subnet. It is used to send traffic to every host in that subnet.",
  },
  {
    title: "Host range",
    explanation:
      "The usable addresses between the network ID and broadcast ID. These are assigned to devices.",
  },
  {
    title: "Subnet mask",
    explanation:
      "A value that separates the network portion and host portion of an IP address, such as 255.255.255.0.",
  },
];

const interviewQuestions = [
  {
    question: "What is subnetting?",
    answer:
      "Subnetting is the process of dividing a larger IP network into smaller networks so addresses, routing, segmentation, and security controls are easier to manage.",
  },
  {
    question: "Why is subnetting used in real networks?",
    answer:
      "Subnetting is used to organize departments, reduce broadcast scope, improve routing, separate trust zones, and apply firewall rules more clearly.",
  },
  {
    question: "What is the network ID?",
    answer:
      "The network ID is the first address of a subnet. It represents the subnet and is not normally assigned to a device.",
  },
  {
    question: "What is the broadcast ID?",
    answer:
      "The broadcast ID is the last address of a subnet. It is used to reach all hosts in that subnet.",
  },
  {
    question: "How many usable hosts are in a /24 subnet?",
    answer:
      "A /24 subnet has 256 total addresses and 254 usable host addresses because the network ID and broadcast ID are reserved.",
  },
  {
    question: "How does subnetting help VAPT and SOC teams?",
    answer:
      "It helps VAPT teams define scan ranges and validate segmentation. It helps SOC teams understand traffic paths, alert scope, and whether communication between networks is expected.",
  },
];

export default function SubnettingPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Subnetting
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          Subnetting is the process of dividing a larger IP network into
          smaller, controlled networks. It helps teams manage IP addresses,
          reduce unnecessary broadcast traffic, separate systems by purpose, and
          enforce security boundaries.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">
            Simple explanation
          </h2>
          <p className="mt-4 leading-7 text-slate-300">
            Think of a large network like an office building. Subnetting divides
            that building into rooms: one for users, one for servers, one for
            security tools, and one for guests. Each room has its own address
            range, and routers or firewalls control movement between them.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">
            Core subnetting terms
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {keyTerms.map((term) => (
              <section
                key={term.title}
                className="rounded-lg border border-slate-800 bg-slate-950 p-6"
              >
                <h3 className="text-2xl font-bold text-white">
                  {term.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-300">
                  {term.explanation}
                </p>
              </section>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">
            /24, /25, /26, and /27 examples
          </h2>
          <div className="mt-6 space-y-5">
            {subnetExamples.map((subnet) => (
              <section
                key={subnet.cidr}
                className="rounded-lg border border-slate-800 bg-slate-950 p-6"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <h3 className="text-2xl font-bold text-white">
                    {subnet.cidr} subnet
                  </h3>
                  <p className="text-sm text-cyan-300">{subnet.mask}</p>
                </div>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <p className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
                    Total size: {subnet.blockSize}
                  </p>
                  <p className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
                    Hosts: {subnet.usableHosts}
                  </p>
                </div>
                <p className="mt-4 leading-7 text-slate-300">
                  {subnet.example}
                </p>
              </section>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              Real-world example: office segmentation
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>Users are placed in 192.168.10.0/24.</li>
              <li>Servers are placed in 192.168.20.0/24.</li>
              <li>Guest Wi-Fi is placed in 192.168.30.0/24.</li>
              <li>A firewall controls which subnet can talk to another subnet.</li>
              <li>Security logs show whether cross-subnet traffic is expected or suspicious.</li>
            </ol>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              Why it is important
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Subnetting makes large networks easier to manage.</li>
              <li>It reduces broadcast traffic inside each network segment.</li>
              <li>It supports routing, firewall rules, VLANs, and access control.</li>
              <li>It helps separate users, servers, guests, and sensitive systems.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT engineers use subnetting to define scan ranges, avoid
              scanning out-of-scope networks, understand reachable hosts, test
              segmentation, and explain whether firewall boundaries are working.
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC analysts use subnetting to understand alert scope, identify
              whether traffic is internal or cross-segment, prioritize sensitive
              network events, and spot unusual movement between subnets.
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Nmap</li>
              <li>Wireshark</li>
              <li>tcpdump</li>
              <li>ipcalc or subnet calculators</li>
              <li>ipconfig, ip addr, route, and traceroute</li>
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
              route print
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ip route
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sn 192.168.1.0/24
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sV 192.168.1.0/27
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Pick a lab range such as 192.168.1.0/24.</li>
            <li>Split it into two /25 subnets and write both network IDs.</li>
            <li>For each /25, write the host range and broadcast ID.</li>
            <li>Repeat the same exercise for /26 and /27.</li>
            <li>Run host discovery only against a legal lab subnet.</li>
            <li>Capture traffic and identify whether communication stays inside one subnet or crosses a gateway.</li>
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
            <li>Subnetting divides one large network into smaller networks.</li>
            <li>Network ID is the first address in a subnet.</li>
            <li>Broadcast ID is the last address in a subnet.</li>
            <li>Host range is the usable address range between them.</li>
            <li>/24 = 255.255.255.0 = 254 usable hosts.</li>
            <li>/25 = 255.255.255.128 = 126 usable hosts.</li>
            <li>/26 = 255.255.255.192 = 62 usable hosts.</li>
            <li>/27 = 255.255.255.224 = 30 usable hosts.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
