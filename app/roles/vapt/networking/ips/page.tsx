const ipsTypes = [
  {
    title: "Prevention vs Detection",
    explanation:
      "Detection alerts on suspicious activity. Prevention can actively block, reset, drop, or quarantine matching traffic.",
  },
  {
    title: "Network IPS",
    explanation:
      "Sits inline on network paths and blocks suspicious traffic before it reaches protected systems.",
  },
  {
    title: "Host IPS",
    explanation:
      "Runs on endpoints or servers and can block suspicious host-level behavior or exploit attempts.",
  },
];

const interviewQuestions = [
  {
    question: "What is an IPS?",
    answer:
      "An IPS is an Intrusion Prevention System. It detects suspicious activity and can actively block or prevent it.",
  },
  {
    question: "How is IPS different from IDS?",
    answer:
      "IDS mainly detects and alerts. IPS is usually inline or host-enforced and can block malicious traffic or behavior.",
  },
  {
    question: "What is a network IPS?",
    answer:
      "A network IPS inspects traffic inline between networks and can drop, reset, or block suspicious packets.",
  },
  {
    question: "What is a host IPS?",
    answer:
      "A host IPS runs on an endpoint or server and blocks suspicious local activity such as exploit behavior or policy violations.",
  },
  {
    question: "What risk comes with IPS blocking?",
    answer:
      "Poorly tuned IPS rules can cause false positives and block legitimate business traffic.",
  },
];

export default function IPSPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          IPS
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          An Intrusion Prevention System detects suspicious activity and can
          actively block it. IPS is useful when organizations want automated
          protection, but it must be tuned carefully to avoid blocking valid
          traffic.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            IPS is like an IDS with enforcement power. If traffic matches a
            dangerous rule, the IPS can drop the packet, reset the session, or
            block the source depending on policy.
          </p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-3">
          {ipsTypes.map((type) => (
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
              <li>An attacker sends exploit traffic to a public server.</li>
              <li>The network IPS inspects traffic inline.</li>
              <li>A rule matches a known exploit pattern.</li>
              <li>The IPS blocks or resets the connection.</li>
              <li>The SOC reviews the prevention alert and supporting logs.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>IPS can reduce successful exploitation attempts.</li>
              <li>It adds active enforcement to detection logic.</li>
              <li>It helps protect exposed services and sensitive segments.</li>
              <li>It needs careful tuning to avoid business disruption.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT teams document when IPS changes scan behavior, blocks test
              traffic, or prevents exploit validation. Any evasion testing must
              be explicitly authorized.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC teams review IPS prevention alerts, validate whether blocking
              was correct, tune rules, and correlate prevention events with
              endpoint and firewall logs.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Suricata IPS mode</li>
              <li>Snort inline mode</li>
              <li>NGFW IPS modules</li>
              <li>Endpoint protection platforms</li>
              <li>SIEM and firewall logs</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              suricata -T -c suricata.yaml
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              suricata -r sample.pcap
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              snort -T -c /etc/snort/snort.conf
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              tail -f eve.json
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Use a safe lab PCAP containing suspicious traffic.</li>
            <li>Run it through Suricata or Snort in analysis mode.</li>
            <li>Review which alerts would be candidates for prevention.</li>
            <li>Discuss the false positive risk before blocking.</li>
            <li>Write a small SOC note with evidence and tuning recommendation.</li>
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
            <li>IPS means Intrusion Prevention System.</li>
            <li>IPS can block, drop, reset, or quarantine.</li>
            <li>IDS detects; IPS prevents.</li>
            <li>Network IPS sits inline.</li>
            <li>Host IPS runs on endpoints or servers.</li>
            <li>IPS tuning is critical for false positives.</li>
            <li>Prevention events need SOC validation.</li>
            <li>Evasion testing requires explicit authorization.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
