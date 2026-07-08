const switchingConcepts = [
  {
    title: "MAC Address Table",
    explanation:
      "A switch learns which MAC address is reachable on which port and uses that table to forward frames.",
  },
  {
    title: "VLAN",
    explanation:
      "A VLAN separates a switch into logical networks so users, servers, guests, and sensitive systems can be isolated.",
  },
  {
    title: "Trunking",
    explanation:
      "A trunk link carries traffic for multiple VLANs between switches or between a switch and router/firewall.",
  },
  {
    title: "STP basics",
    explanation:
      "Spanning Tree Protocol helps prevent switching loops by blocking redundant paths when needed.",
  },
  {
    title: "Port Security basics",
    explanation:
      "Port security limits which MAC addresses can use a switch port and can reduce rogue device risk.",
  },
];

const interviewQuestions = [
  {
    question: "What is switching?",
    answer:
      "Switching forwards frames inside a local network using MAC addresses and switch ports.",
  },
  {
    question: "How does a switch learn MAC addresses?",
    answer:
      "A switch learns source MAC addresses from incoming frames and records them in its MAC address table.",
  },
  {
    question: "What is the difference between hub, switch, and router?",
    answer:
      "A hub repeats traffic to all ports, a switch forwards frames using MAC addresses, and a router forwards packets between networks.",
  },
  {
    question: "What is a VLAN?",
    answer:
      "A VLAN is a logical network segment on a switch used to separate traffic and improve security and management.",
  },
  {
    question: "Why is switching important in VAPT?",
    answer:
      "Switching knowledge helps testers understand local network exposure, VLAN boundaries, trunk risks, rogue device controls, and segmentation.",
  },
];

export default function SwitchingPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Switching
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          Switching moves frames inside a local network. Switches use MAC
          addresses, VLANs, trunks, and loop-prevention features to connect
          devices efficiently and securely.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            A switch connects devices in the same local network. It learns where
            devices are by their MAC addresses and sends frames only toward the
            correct port when possible.
          </p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {switchingConcepts.map((concept) => (
            <section
              key={concept.title}
              className="rounded-lg border border-slate-800 bg-slate-950 p-6"
            >
              <h2 className="text-2xl font-bold text-white">
                {concept.title}
              </h2>
              <p className="mt-3 leading-7 text-slate-300">
                {concept.explanation}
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
              <li>User laptops connect to access switch ports.</li>
              <li>The switch learns each laptop MAC address.</li>
              <li>Users are placed in a user VLAN.</li>
              <li>Servers are placed in a server VLAN.</li>
              <li>A trunk carries multiple VLANs to a firewall or core switch.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Switching controls local network communication.</li>
              <li>VLANs support segmentation and security boundaries.</li>
              <li>Trunks can expose multiple VLANs if misconfigured.</li>
              <li>Port security helps reduce unauthorized device access.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">
            Hub vs Switch vs Router
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <p className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
              Hub repeats traffic to all ports and does not learn MAC addresses.
            </p>
            <p className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
              Switch forwards frames inside a local network using MAC addresses.
            </p>
            <p className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
              Router forwards packets between different networks using IP routes.
            </p>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT engineers review VLAN design, trunk exposure, switch port
              security, local network visibility, and whether segmentation
              prevents unauthorized access.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC teams use switch logs, MAC address tables, and network access
              events to investigate rogue devices, movement, and unusual local
              network activity.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Switch CLI</li>
              <li>Wireshark</li>
              <li>Nmap inside authorized VLANs</li>
              <li>Network access control logs</li>
              <li>MAC address table review</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              show mac address-table
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              show vlan brief
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              show interfaces trunk
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              arp -a
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Draw a small network with users, servers, and guest VLANs.</li>
            <li>List which VLANs should communicate with each other.</li>
            <li>Review a sample MAC address table and identify learned ports.</li>
            <li>Explain how trunking carries multiple VLANs.</li>
            <li>Document one switch misconfiguration risk and remediation.</li>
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
            <li>Switching works mainly at Layer 2.</li>
            <li>Switches learn MAC addresses.</li>
            <li>Hubs repeat traffic to all ports.</li>
            <li>Routers connect different networks.</li>
            <li>VLANs create logical separation.</li>
            <li>Trunks carry multiple VLANs.</li>
            <li>STP helps prevent loops.</li>
            <li>Port security limits allowed MAC addresses.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
