const natTypes = [
  {
    title: "Static NAT",
    explanation:
      "Maps one private IP address to one public IP address. It is often used when an internal service needs a fixed public mapping.",
  },
  {
    title: "Dynamic NAT",
    explanation:
      "Maps private addresses to a pool of public addresses as needed. The mapping can change over time.",
  },
  {
    title: "PAT",
    explanation:
      "Port Address Translation lets many private hosts share one public IP address by tracking different source ports.",
  },
];

const interviewQuestions = [
  {
    question: "What is NAT?",
    answer:
      "NAT is Network Address Translation. It changes source or destination IP information so private networks can communicate through public or different network spaces.",
  },
  {
    question: "What is PAT?",
    answer:
      "PAT is Port Address Translation. It allows many internal hosts to share one public IP address by translating source ports.",
  },
  {
    question: "What is the difference between public and private IP addresses?",
    answer:
      "Public IP addresses are routable on the internet. Private IP addresses are used internally and usually require NAT to access the internet.",
  },
  {
    question: "Why is NAT important?",
    answer:
      "NAT conserves public IPv4 addresses, hides internal addressing, enables internet access for private networks, and supports port forwarding.",
  },
  {
    question: "How does NAT affect VAPT?",
    answer:
      "NAT affects reachability, source attribution, port forwarding tests, external exposure checks, and interpretation of logs.",
  },
];

export default function NATPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          NAT
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          NAT translates IP addresses between networks. It is commonly used so
          private internal devices can access the internet through public IP
          addresses and so selected services can be published safely.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            NAT works like a front desk. Internal devices use private addresses,
            but the outside world sees the public address of the router or
            firewall. The NAT device remembers each connection and sends replies
            back to the correct internal host.
          </p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-3">
          {natTypes.map((type) => (
            <section
              key={type.title}
              className="rounded-lg border border-slate-800 bg-slate-950 p-6"
            >
              <h2 className="text-2xl font-bold text-white">{type.title}</h2>
              <p className="mt-3 leading-7 text-slate-300">
                {type.explanation}
              </p>
            </section>
          ))}
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              Real-world example
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>A laptop uses private IP 192.168.1.25.</li>
              <li>It connects to a website on the internet.</li>
              <li>The firewall changes the source to its public IP address.</li>
              <li>The website replies to the public IP address.</li>
              <li>The firewall maps the response back to 192.168.1.25.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>NAT reduces public IPv4 address usage.</li>
              <li>It enables private networks to access the internet.</li>
              <li>It affects service exposure and port forwarding.</li>
              <li>It can complicate log attribution and source tracking.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT engineers review NAT to understand public exposure, port
              forwarding, internal-to-external reachability, and why an external
              scan may not match internal service layout.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC analysts use NAT logs to map public activity back to internal
              hosts, investigate outbound connections, and identify which device
              created a session.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Nmap from internal and external views</li>
              <li>Firewall NAT tables</li>
              <li>Router logs</li>
              <li>tcpdump and Wireshark</li>
              <li>SIEM correlation queries</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ip addr
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              curl ifconfig.me
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -Pn public.example.com
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              tcpdump -i any host 192.168.1.25
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Identify your private IP address and public IP address.</li>
            <li>Open a connection to a website and capture traffic locally.</li>
            <li>Compare the local source IP with the public IP seen externally.</li>
            <li>Review a lab router or firewall NAT table if available.</li>
            <li>Explain why inbound access needs port forwarding or firewall rules.</li>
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
            <li>NAT means Network Address Translation.</li>
            <li>Static NAT maps one private IP to one public IP.</li>
            <li>Dynamic NAT uses a pool of public IPs.</li>
            <li>PAT lets many hosts share one public IP using ports.</li>
            <li>Private IPs are not routed directly on the internet.</li>
            <li>NAT is common in enterprise firewalls and routers.</li>
            <li>Port forwarding exposes selected internal services.</li>
            <li>NAT logs are important for investigations.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
