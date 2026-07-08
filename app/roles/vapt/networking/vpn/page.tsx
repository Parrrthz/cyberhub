const vpnTypes = [
  {
    title: "Site-to-site VPN",
    explanation:
      "Connects two networks, such as a branch office and headquarters, through an encrypted tunnel.",
  },
  {
    title: "Remote access VPN",
    explanation:
      "Allows individual users to securely access internal resources from outside the corporate network.",
  },
  {
    title: "IPSec VPN",
    explanation:
      "A common VPN technology that secures IP traffic using authentication, encryption, and tunnel policies.",
  },
  {
    title: "SSL VPN",
    explanation:
      "A VPN approach that commonly uses TLS to provide remote access through a client or browser-based portal.",
  },
];

const interviewQuestions = [
  {
    question: "What is a VPN?",
    answer:
      "A VPN is a Virtual Private Network. It creates an encrypted tunnel between users, devices, or networks over an untrusted network.",
  },
  {
    question: "What is the difference between site-to-site and remote access VPN?",
    answer:
      "Site-to-site VPN connects networks to each other. Remote access VPN connects individual users to an internal network.",
  },
  {
    question: "What is IPSec?",
    answer:
      "IPSec is a suite of protocols used to secure IP traffic with authentication, integrity, and encryption.",
  },
  {
    question: "What is SSL VPN?",
    answer:
      "SSL VPN uses TLS-based access to provide secure remote connectivity, often through a VPN client or web portal.",
  },
  {
    question: "Why is VPN important in VAPT?",
    answer:
      "VPN access often defines internal test reachability. VAPT teams check exposed VPN portals, authentication controls, split tunneling, and access boundaries.",
  },
];

export default function VPNPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          VPN
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          A VPN creates an encrypted tunnel across an untrusted network. It is
          commonly used for remote work, branch connectivity, cloud access, and
          controlled internal testing.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            A VPN wraps traffic inside an encrypted tunnel so it can travel
            safely through the internet. After connecting, a user may receive an
            internal IP address and access systems based on VPN policy.
          </p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          {vpnTypes.map((type) => (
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
            <h2 className="text-2xl font-bold text-white">Real-world example</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>An employee connects to a remote access VPN from home.</li>
              <li>The VPN authenticates the user and checks MFA.</li>
              <li>The client receives internal routes or split-tunnel routes.</li>
              <li>Traffic to internal systems travels through the tunnel.</li>
              <li>Firewall and VPN logs record the session.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>VPNs protect remote access to internal systems.</li>
              <li>They define what testers and users can reach.</li>
              <li>Weak VPN authentication can expose an organization.</li>
              <li>Split tunneling and routes affect traffic visibility.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT engineers use VPN access for internal assessments and review
              exposed VPN portals, MFA enforcement, user access scope, routes,
              and segmentation after connection.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC analysts monitor VPN login failures, impossible travel,
              unusual session duration, unexpected source countries, and access
              to sensitive networks.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>VPN client logs</li>
              <li>Firewall and VPN gateway logs</li>
              <li>Nmap after VPN connection</li>
              <li>Wireshark for route and tunnel troubleshooting</li>
              <li>SIEM dashboards for remote access monitoring</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ipconfig
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ip route
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              traceroute internal.example.local
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap -sn 10.10.10.0/24
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Connect to a legal lab VPN or training environment.</li>
            <li>Check your new IP address and routing table.</li>
            <li>Identify which internal subnets are reachable.</li>
            <li>Run host discovery only against authorized lab ranges.</li>
            <li>Document whether traffic is full tunnel or split tunnel.</li>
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
            <li>VPN means Virtual Private Network.</li>
            <li>Site-to-site connects networks.</li>
            <li>Remote access connects users.</li>
            <li>IPSec secures IP traffic.</li>
            <li>SSL VPN commonly uses TLS-based access.</li>
            <li>MFA is critical for remote VPN access.</li>
            <li>Split tunneling affects traffic routing.</li>
            <li>VPN logs are important SOC evidence.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
