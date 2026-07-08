const records = [
  { name: "A", use: "Maps a domain name to an IPv4 address." },
  { name: "AAAA", use: "Maps a domain name to an IPv6 address." },
  { name: "CNAME", use: "Creates an alias from one name to another name." },
  { name: "MX", use: "Identifies mail servers for a domain." },
  { name: "TXT", use: "Stores text values such as SPF, DKIM, DMARC, and verification data." },
  { name: "NS", use: "Identifies authoritative name servers for a domain." },
];

const interviewQuestions = [
  {
    question: "What is DNS?",
    answer:
      "DNS is the Domain Name System. It translates human-friendly domain names into IP addresses and stores other domain-related records.",
  },
  {
    question: "What is the DNS hierarchy?",
    answer:
      "DNS follows a hierarchy: root servers, top-level domains, authoritative name servers, and records for specific domains or hosts.",
  },
  {
    question: "What is the difference between recursive and iterative DNS queries?",
    answer:
      "A recursive resolver does the lookup work for the client. In iterative resolution, each DNS server points the resolver toward the next server until the answer is found.",
  },
  {
    question: "Which DNS record maps a domain to IPv4?",
    answer:
      "An A record maps a domain name to an IPv4 address.",
  },
  {
    question: "Why is DNS important in VAPT?",
    answer:
      "DNS helps testers discover subdomains, mail infrastructure, name servers, cloud services, misconfigurations, and possible takeover risks.",
  },
];

export default function DNSPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          DNS
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          DNS translates names like example.com into addresses that computers
          can use. It is essential for browsing, email delivery, cloud services,
          asset discovery, and security investigations.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            DNS works like a distributed phone book. A user remembers a domain
            name, the resolver asks DNS servers for the matching records, and
            the browser uses the returned IP address to connect.
          </p>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">DNS hierarchy</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>Root servers know where top-level domain servers are.</li>
              <li>TLD servers handle zones such as .com, .org, and .in.</li>
              <li>Authoritative name servers hold records for a domain.</li>
              <li>Resolvers cache answers to speed up future lookups.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              Recursive vs iterative
            </h2>
            <p className="mt-4 leading-7 text-slate-300">
              In a recursive query, the resolver returns the final answer for
              the client. In iterative lookup, DNS servers return referrals,
              guiding the resolver from root to TLD to authoritative servers.
            </p>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Common DNS records</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {records.map((record) => (
              <div
                key={record.name}
                className="rounded-md border border-slate-800 bg-slate-900 p-4"
              >
                <h3 className="text-xl font-bold text-white">{record.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {record.use}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              Real-world example
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>You type example.com into a browser.</li>
              <li>Your resolver checks cache and then asks DNS servers.</li>
              <li>The authoritative server returns an A or AAAA record.</li>
              <li>The browser connects to the returned IP address.</li>
              <li>Security tools may log the domain lookup for investigation.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>DNS reveals infrastructure and external attack surface.</li>
              <li>Misconfigured records can expose services or takeover risks.</li>
              <li>DNS logs help detect malware, phishing, and data exfiltration.</li>
              <li>Email security depends heavily on DNS TXT records.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              DNS enumeration helps identify subdomains, name servers, mail
              records, cloud assets, stale CNAME records, and exposed
              infrastructure before deeper testing.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC teams investigate DNS queries to detect suspicious domains,
              command-and-control traffic, phishing activity, and unusual
              resolution patterns.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>nslookup</li>
              <li>dig</li>
              <li>host</li>
              <li>Amass and subfinder</li>
              <li>DNS logs and SIEM queries</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nslookup example.com
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              dig example.com A
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              dig example.com MX
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              host example.com
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Query A, AAAA, MX, TXT, and NS records for a domain you own or a training domain.</li>
            <li>Compare nslookup, dig, and host output.</li>
            <li>Trace the DNS resolution path using dig options in a lab.</li>
            <li>Document which records reveal useful security information.</li>
            <li>Review DNS traffic in Wireshark while resolving a domain.</li>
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
            <li>DNS translates names to records.</li>
            <li>A maps to IPv4, AAAA maps to IPv6.</li>
            <li>CNAME is an alias.</li>
            <li>MX identifies mail servers.</li>
            <li>TXT stores SPF, DKIM, DMARC, and verification text.</li>
            <li>NS identifies authoritative name servers.</li>
            <li>Recursive resolver gets the answer for the client.</li>
            <li>DNS logs are valuable for SOC investigations.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
