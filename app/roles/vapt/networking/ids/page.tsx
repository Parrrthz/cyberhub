const idsTypes = [
  {
    title: "Signature based IDS",
    explanation:
      "Detects known attack patterns using rules or signatures, such as a known exploit string or suspicious packet pattern.",
  },
  {
    title: "Anomaly based IDS",
    explanation:
      "Detects behavior that differs from a learned baseline, such as unusual traffic volume, protocol use, or connection pattern.",
  },
  {
    title: "Snort basics",
    explanation:
      "Snort is an open-source IDS/IPS engine that uses rules to inspect traffic and generate alerts for suspicious activity.",
  },
];

const interviewQuestions = [
  {
    question: "What is an IDS?",
    answer:
      "An IDS is an Intrusion Detection System. It monitors activity and generates alerts when it detects suspicious or malicious behavior.",
  },
  {
    question: "What is signature based detection?",
    answer:
      "Signature based detection matches traffic or events against known attack patterns or rules.",
  },
  {
    question: "What is anomaly based detection?",
    answer:
      "Anomaly based detection looks for behavior that is unusual compared with normal baseline activity.",
  },
  {
    question: "What is Snort?",
    answer:
      "Snort is an open-source network IDS/IPS tool that inspects traffic using rules and can generate alerts for suspicious packets.",
  },
  {
    question: "How is IDS different from IPS?",
    answer:
      "An IDS detects and alerts. An IPS can sit inline and actively block or prevent matching traffic.",
  },
];

export default function IDSPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          IDS
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          An Intrusion Detection System monitors network or host activity and
          raises alerts when it identifies suspicious behavior. IDS is a core
          part of SOC monitoring and detection engineering.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            IDS watches traffic or system behavior and tells defenders when
            something looks malicious. It usually does not block traffic by
            itself; it creates alerts that analysts investigate.
          </p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-3">
          {idsTypes.map((type) => (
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
              <li>An attacker scans a public server.</li>
              <li>The IDS sees many connection attempts across ports.</li>
              <li>A rule triggers a port scan alert.</li>
              <li>The SOC analyst checks source IP, destination, time, and logs.</li>
              <li>The event is escalated or tuned based on evidence.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>IDS provides visibility into suspicious activity.</li>
              <li>It helps detect scans, exploits, malware, and policy violations.</li>
              <li>Alerts support incident response and threat hunting.</li>
              <li>Rules can be tuned to reduce false positives.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT teams may coordinate with defenders to test whether scanning,
              exploit attempts in labs, and suspicious traffic are detected and
              logged correctly.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              IDS alerts are a daily SOC input. Analysts validate alerts,
              correlate with logs, tune noisy rules, and escalate confirmed
              suspicious activity.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Snort</li>
              <li>Suricata</li>
              <li>Zeek</li>
              <li>Wireshark</li>
              <li>SIEM platforms</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              snort -T -c /etc/snort/snort.conf
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              snort -A console -q -c /etc/snort/snort.conf -i eth0
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              suricata -r sample.pcap
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              zeek -r sample.pcap
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Practical lab</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Use a legal lab PCAP with scanning or suspicious traffic.</li>
            <li>Run the PCAP through Snort or Suricata.</li>
            <li>Review generated alerts and rule IDs.</li>
            <li>Open the same PCAP in Wireshark to validate evidence.</li>
            <li>Write whether each alert is true positive or false positive.</li>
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
            <li>IDS means Intrusion Detection System.</li>
            <li>IDS alerts but usually does not block.</li>
            <li>Signature detection matches known patterns.</li>
            <li>Anomaly detection finds unusual behavior.</li>
            <li>Snort is a common IDS/IPS engine.</li>
            <li>Suricata and Zeek are common network security tools.</li>
            <li>SOC analysts validate IDS alerts.</li>
            <li>Tuning reduces false positives.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
