const cidrExamples = [
  {
    cidr: "/24",
    mask: "255.255.255.0",
    size: "256 total addresses, 254 usable hosts",
    example: "192.168.10.0/24 covers 192.168.10.0 to 192.168.10.255.",
  },
  {
    cidr: "/25",
    mask: "255.255.255.128",
    size: "128 total addresses, 126 usable hosts",
    example: "192.168.10.0/25 covers 192.168.10.0 to 192.168.10.127.",
  },
  {
    cidr: "/26",
    mask: "255.255.255.192",
    size: "64 total addresses, 62 usable hosts",
    example: "192.168.10.0/26 covers 192.168.10.0 to 192.168.10.63.",
  },
  {
    cidr: "/27",
    mask: "255.255.255.224",
    size: "32 total addresses, 30 usable hosts",
    example: "192.168.10.0/27 covers 192.168.10.0 to 192.168.10.31.",
  },
];

const interviewQuestions = [
  {
    question: "What is CIDR?",
    answer:
      "CIDR means Classless Inter-Domain Routing. It writes an IP network with a prefix length, such as 192.168.1.0/24, instead of only using old classful A, B, and C networks.",
  },
  {
    question: "Why is CIDR used?",
    answer:
      "CIDR is used to allocate IP ranges more efficiently, summarize routes, define firewall scopes, and represent networks clearly in routing and cloud security rules.",
  },
  {
    question: "What does /24 mean?",
    answer:
      "/24 means the first 24 bits are the network portion. In IPv4 it commonly maps to 255.255.255.0 and gives 254 usable host addresses.",
  },
  {
    question: "What is VLSM?",
    answer:
      "VLSM means Variable Length Subnet Masking. It allows different subnet sizes inside the same larger network based on how many hosts each segment needs.",
  },
  {
    question: "How does CIDR help VAPT?",
    answer:
      "CIDR helps testers understand scope, avoid out-of-scope scans, define Nmap ranges, review firewall rules, and explain which IP ranges are exposed.",
  },
];

export default function CIDRPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          CIDR
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          CIDR is a compact way to write IP networks using slash notation. It is
          used in routing tables, cloud security groups, firewall rules, VPN
          scopes, and VAPT scan ranges.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            CIDR notation combines an IP address with a prefix length. In
            192.168.1.0/24, the /24 tells you how many bits belong to the
            network. A smaller prefix, such as /16, usually covers a larger
            range. A larger prefix, such as /27, covers a smaller range.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">CIDR examples</h2>
          <div className="mt-6 space-y-5">
            {cidrExamples.map((item) => (
              <section
                key={item.cidr}
                className="rounded-lg border border-slate-800 bg-slate-950 p-6"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <h3 className="text-2xl font-bold text-white">
                    {item.cidr}
                  </h3>
                  <p className="text-sm text-cyan-300">{item.mask}</p>
                </div>
                <p className="mt-3 text-slate-300">{item.size}</p>
                <p className="mt-3 leading-7 text-slate-300">{item.example}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              Real-world example
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>A cloud firewall allows admin access only from 203.0.113.0/27.</li>
              <li>An internal server subnet is documented as 10.20.30.0/24.</li>
              <li>A VAPT scope lists only 10.20.30.0/25 for testing.</li>
              <li>The tester scans only that CIDR range and excludes the rest.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>It represents network ranges clearly and compactly.</li>
              <li>It avoids waste compared with old classful addressing.</li>
              <li>It helps summarize routes and reduce routing table size.</li>
              <li>It keeps security scopes precise in firewalls and scans.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              CIDR tells a tester exactly what range is in scope. It is used in
              Nmap scans, firewall reviews, cloud security group checks, and
              segmentation validation.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC analysts use CIDR to group internal networks, tune detections,
              identify expected traffic, and decide whether an IP belongs to a
              trusted or suspicious range.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Nmap</li>
              <li>ipcalc or subnet calculators</li>
              <li>Firewall and cloud security group consoles</li>
              <li>SIEM allowlists and network asset inventories</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sn 192.168.1.0/24
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sV 192.168.1.0/27
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ipcalc 192.168.1.0/26
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ip route
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Write the ranges for 192.168.1.0/24, /25, /26, and /27.</li>
            <li>Calculate network ID, broadcast ID, and usable hosts for each.</li>
            <li>Run host discovery against a legal lab CIDR range.</li>
            <li>Compare your calculated host range with Nmap results.</li>
            <li>Explain where VLSM would save addresses in a small office.</li>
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
            <li>CIDR format: IP address plus slash prefix.</li>
            <li>/24 = 255.255.255.0 = 254 usable hosts.</li>
            <li>/25 = 255.255.255.128 = 126 usable hosts.</li>
            <li>/26 = 255.255.255.192 = 62 usable hosts.</li>
            <li>/27 = 255.255.255.224 = 30 usable hosts.</li>
            <li>VLSM uses different subnet sizes as needed.</li>
            <li>Smaller prefix number means larger range.</li>
            <li>Larger prefix number means smaller range.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
