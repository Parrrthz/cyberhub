const doraSteps = [
  {
    title: "Discover",
    explanation:
      "The client broadcasts to find available DHCP servers on the network.",
  },
  {
    title: "Offer",
    explanation:
      "A DHCP server offers an IP address, subnet mask, gateway, DNS server, and lease details.",
  },
  {
    title: "Request",
    explanation:
      "The client requests the offered address from the selected DHCP server.",
  },
  {
    title: "Acknowledge",
    explanation:
      "The server confirms the lease and the client starts using the assigned configuration.",
  },
];

const interviewQuestions = [
  {
    question: "What is DHCP?",
    answer:
      "DHCP is Dynamic Host Configuration Protocol. It automatically assigns IP configuration such as IP address, subnet mask, gateway, DNS servers, and lease time.",
  },
  {
    question: "What is the DORA process?",
    answer:
      "DORA stands for Discover, Offer, Request, Acknowledge. It describes how a DHCP client obtains network configuration from a DHCP server.",
  },
  {
    question: "What is a DHCP scope?",
    answer:
      "A DHCP scope is a configured pool of IP addresses and options that a DHCP server can lease to clients on a network.",
  },
  {
    question: "What is DHCP lease time?",
    answer:
      "Lease time defines how long a client can use an assigned IP address before renewing or requesting a new lease.",
  },
  {
    question: "What is DHCP reservation?",
    answer:
      "A reservation maps a specific MAC address to a specific IP address so the same device receives the same address.",
  },
  {
    question: "What are common DHCP attacks?",
    answer:
      "Common DHCP attacks include rogue DHCP servers, DHCP starvation, and malicious gateway or DNS assignment.",
  },
];

export default function DHCPPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          DHCP
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          DHCP automatically gives devices the network settings they need. It
          reduces manual configuration and helps networks assign addresses,
          gateways, DNS servers, and lease times at scale.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            When a laptop joins a network, it usually does not already know
            which IP address to use. DHCP gives it a valid address and tells it
            where the gateway and DNS servers are.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-bold text-white">DORA process</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {doraSteps.map((step) => (
              <section
                key={step.title}
                className="rounded-lg border border-slate-800 bg-slate-950 p-6"
              >
                <h3 className="text-2xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-300">
                  {step.explanation}
                </p>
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
              <li>A new employee connects to office Wi-Fi.</li>
              <li>The device sends a DHCP Discover broadcast.</li>
              <li>The DHCP server offers an address from the user VLAN scope.</li>
              <li>The client accepts the lease and receives DNS and gateway settings.</li>
              <li>After the lease time, the client renews the address.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>It prevents manual IP configuration at scale.</li>
              <li>Scopes help control which addresses clients receive.</li>
              <li>Reservations keep important devices on predictable addresses.</li>
              <li>Rogue DHCP can redirect users to attacker-controlled services.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT checks include identifying DHCP servers, reviewing scope
              design, checking for rogue DHCP risk, and understanding how users
              receive gateway and DNS settings.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC teams use DHCP logs to map IP addresses to devices, track
              suspicious hosts, investigate rogue devices, and correlate alerts
              with lease history.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Wireshark</li>
              <li>tcpdump</li>
              <li>ipconfig or ip addr</li>
              <li>DHCP server logs</li>
              <li>Network access control tools</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ipconfig /all
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ipconfig /release
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ipconfig /renew
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              tcpdump -i any port 67 or port 68
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Check your current IP address, gateway, DNS server, and lease details.</li>
            <li>Capture DHCP traffic while renewing an address in a lab.</li>
            <li>Identify Discover, Offer, Request, and Acknowledge packets.</li>
            <li>Review which DHCP options were assigned.</li>
            <li>Write why rogue DHCP would be dangerous in that network.</li>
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
            <li>DHCP automatically assigns network settings.</li>
            <li>DORA means Discover, Offer, Request, Acknowledge.</li>
            <li>DHCP server uses UDP port 67.</li>
            <li>DHCP client uses UDP port 68.</li>
            <li>Scope is the address pool.</li>
            <li>Lease time controls how long an address is used.</li>
            <li>Reservation maps MAC to IP.</li>
            <li>Rogue DHCP can redirect gateway or DNS traffic.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
