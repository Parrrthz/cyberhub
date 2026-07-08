const routingTypes = [
  {
    title: "Static Routing",
    explanation:
      "Routes are manually configured by an administrator. Static routes are predictable but do not automatically adapt to network changes.",
  },
  {
    title: "Dynamic Routing",
    explanation:
      "Routers exchange route information automatically using routing protocols.",
  },
  {
    title: "RIP",
    explanation:
      "A distance-vector routing protocol that uses hop count and is mostly seen in labs or legacy environments.",
  },
  {
    title: "OSPF",
    explanation:
      "A link-state routing protocol commonly used in enterprise networks for scalable internal routing.",
  },
  {
    title: "EIGRP basics",
    explanation:
      "A Cisco-origin routing protocol that uses metrics such as bandwidth and delay to choose paths.",
  },
  {
    title: "Route table",
    explanation:
      "A table that tells a device where to send traffic for specific destination networks.",
  },
];

const interviewQuestions = [
  {
    question: "What is routing?",
    answer:
      "Routing is the process of forwarding packets between networks using route tables and next-hop decisions.",
  },
  {
    question: "What is a static route?",
    answer:
      "A static route is manually configured and does not change unless an administrator updates it.",
  },
  {
    question: "What is dynamic routing?",
    answer:
      "Dynamic routing uses protocols such as RIP, OSPF, or EIGRP to learn and update routes automatically.",
  },
  {
    question: "What is traceroute used for?",
    answer:
      "Traceroute shows the path traffic takes toward a destination and helps identify routing hops or delays.",
  },
  {
    question: "Why is routing important for VAPT?",
    answer:
      "Routing determines which targets are reachable, where segmentation exists, and how packets move through firewalls and network zones.",
  },
];

export default function RoutingPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Routing
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          Routing decides how packets move between networks. Routers, firewalls,
          cloud route tables, and operating systems all use routes to choose the
          next hop for traffic.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            If switching moves traffic inside a local network, routing moves
            traffic between different networks. A route table says which gateway
            or interface should be used for each destination.
          </p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {routingTypes.map((type) => (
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
              <li>A user device sends traffic to a server in another subnet.</li>
              <li>The packet goes to the default gateway.</li>
              <li>The router checks its route table.</li>
              <li>The packet is forwarded toward the destination network.</li>
              <li>Traceroute can reveal the hop path used by the traffic.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Routing controls reachability between networks.</li>
              <li>Bad routes can expose or break sensitive systems.</li>
              <li>Route tables reveal trust zones and network design.</li>
              <li>Routing affects scanning, segmentation, and incident paths.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT engineers use routing knowledge to understand reachable
              scope, identify segmentation boundaries, troubleshoot scan
              results, and explain why a host is or is not accessible.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC analysts use routing context to understand traffic paths,
              investigate lateral movement, and determine whether network flows
              match expected enterprise design.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>traceroute and tracert</li>
              <li>route print and ip route</li>
              <li>Nmap</li>
              <li>Wireshark</li>
              <li>Router and firewall route tables</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              ip route
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              route print
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              traceroute example.com
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              nmap --traceroute 192.168.1.10
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Check your local route table.</li>
            <li>Identify your default gateway.</li>
            <li>Run traceroute to a safe destination.</li>
            <li>Compare traceroute results from two different networks.</li>
            <li>Draw the route path and mark where filtering could occur.</li>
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
            <li>Routing moves traffic between networks.</li>
            <li>Static routes are manually configured.</li>
            <li>Dynamic routing learns routes automatically.</li>
            <li>RIP uses hop count.</li>
            <li>OSPF is common in enterprise internal routing.</li>
            <li>EIGRP is common in Cisco environments.</li>
            <li>Route table decides next hop.</li>
            <li>Traceroute shows packet path.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
