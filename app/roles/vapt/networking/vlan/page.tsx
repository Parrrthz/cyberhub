const vlanTypes = [
  {
    title: "Default VLAN",
    explanation:
      "The VLAN that switch ports belong to by default. On many Cisco switches this is VLAN 1, and it should not be used for sensitive production traffic.",
  },
  {
    title: "Data VLAN",
    explanation:
      "A VLAN used for normal user or server data traffic, such as employee workstations or application servers.",
  },
  {
    title: "Management VLAN",
    explanation:
      "A VLAN used to manage switches, routers, firewalls, and other network devices. It should be tightly restricted.",
  },
  {
    title: "Voice VLAN",
    explanation:
      "A VLAN used for IP phones and voice traffic, often configured separately for quality of service and isolation.",
  },
  {
    title: "Native VLAN",
    explanation:
      "The VLAN used for untagged traffic on an 802.1Q trunk. It should be changed from defaults and not used for normal user traffic.",
  },
];

const vlanConcepts = [
  {
    title: "Access Port",
    explanation:
      "A switch port assigned to one VLAN. End-user devices such as laptops, printers, and IP cameras usually connect to access ports.",
  },
  {
    title: "Trunk Port",
    explanation:
      "A switch port that carries traffic for multiple VLANs, usually between switches or between a switch and router/firewall.",
  },
  {
    title: "802.1Q tagging",
    explanation:
      "A standard that adds VLAN tags to Ethernet frames on trunk links so switches know which VLAN the traffic belongs to.",
  },
  {
    title: "Inter-VLAN Routing",
    explanation:
      "Routing between VLANs using a router, Layer 3 switch, or firewall. Without it, hosts in different VLANs cannot normally communicate.",
  },
  {
    title: "Router-on-a-Stick",
    explanation:
      "A design where one router interface uses subinterfaces to route between multiple VLANs over a trunk link.",
  },
  {
    title: "VLAN IDs and ranges",
    explanation:
      "VLAN IDs normally range from 1 to 4094. VLANs 1-1005 are normal range on Cisco switches, and 1006-4094 are extended range.",
  },
];

const interviewQuestions = [
  {
    question: "What is VLAN?",
    answer:
      "A VLAN is a Virtual Local Area Network. It logically separates devices on a switch into different broadcast domains.",
  },
  {
    question: "Why is VLAN used?",
    answer:
      "VLANs are used for segmentation, better management, reduced broadcast scope, access control, and separation of users, servers, voice, guests, and management traffic.",
  },
  {
    question: "What is the difference between broadcast domain and collision domain?",
    answer:
      "A broadcast domain is the area that receives broadcast traffic. A collision domain is where packet collisions can occur, mostly relevant to older shared Ethernet and hubs.",
  },
  {
    question: "What is an access port?",
    answer:
      "An access port belongs to one VLAN and is normally used for end-user devices.",
  },
  {
    question: "What is a trunk port?",
    answer:
      "A trunk port carries traffic for multiple VLANs using tagging such as 802.1Q.",
  },
  {
    question: "What is native VLAN?",
    answer:
      "The native VLAN is the VLAN used for untagged frames on an 802.1Q trunk.",
  },
  {
    question: "What is inter-VLAN routing?",
    answer:
      "Inter-VLAN routing allows devices in different VLANs to communicate through a router, Layer 3 switch, or firewall.",
  },
  {
    question: "What is VLAN hopping?",
    answer:
      "VLAN hopping is an attack technique that attempts to send traffic into another VLAN, commonly discussed through switch spoofing or double-tagging basics.",
  },
  {
    question: "How is VLAN relevant to VAPT?",
    answer:
      "VAPT engineers review VLAN design, trunk exposure, inter-VLAN rules, management VLAN access, and segmentation weaknesses.",
  },
];

export default function VLANPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <article className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Networking topic
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          VLAN
        </h1>
        <p className="mt-5 max-w-4xl leading-7 text-slate-300">
          VLAN means Virtual Local Area Network. It lets a switch separate
          devices into logical networks even when they are connected to the same
          physical switching infrastructure.
        </p>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Simple explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">
            A VLAN works like a separate room inside the same switch. User
            laptops, servers, guests, phones, and network devices can be placed
            into different VLANs so their traffic is separated and controlled.
          </p>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              Real-world example
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
              <li>Employees are placed in VLAN 10.</li>
              <li>Servers are placed in VLAN 20.</li>
              <li>IP phones are placed in VLAN 30.</li>
              <li>Network device management is placed in VLAN 99.</li>
              <li>A firewall controls which VLANs can communicate.</li>
            </ol>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Why important</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>VLANs reduce broadcast scope.</li>
              <li>They separate users, servers, guests, voice, and management traffic.</li>
              <li>They support least-privilege network access.</li>
              <li>They make enterprise segmentation easier to design and audit.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {vlanTypes.map((type) => (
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

        <section className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {vlanConcepts.map((concept) => (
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
              Broadcast vs collision domain
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>A broadcast domain receives Layer 2 broadcast traffic.</li>
              <li>Each VLAN is a separate broadcast domain.</li>
              <li>A collision domain is where frame collisions can happen.</li>
              <li>Switch ports reduce collision domains compared with hubs.</li>
            </ul>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">
              VLAN hopping attack basics
            </h2>
            <p className="mt-4 leading-7 text-slate-300">
              VLAN hopping attempts to send traffic into a VLAN the attacker
              should not access. Common theory includes switch spoofing and
              double-tagging. Testing this must be authorized and done only in a
              controlled lab.
            </p>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">VAPT relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              VAPT engineers review VLAN segmentation, trunk configuration,
              native VLAN settings, management VLAN exposure, inter-VLAN access
              rules, and whether users can reach restricted networks.
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">SOC relevance</h2>
            <p className="mt-4 leading-7 text-slate-300">
              SOC analysts use VLAN context to understand expected traffic,
              investigate lateral movement, identify rogue devices, and
              prioritize alerts from sensitive management or server VLANs.
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-2xl font-bold text-white">Tools used</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li>Cisco Packet Tracer</li>
              <li>Switch CLI</li>
              <li>Wireshark</li>
              <li>Nmap inside authorized VLANs</li>
              <li>Firewall and switch logs</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">
            VLAN security best practices
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
            <li>Do not use VLAN 1 for sensitive traffic.</li>
            <li>Use a dedicated management VLAN with restricted access.</li>
            <li>Disable unused switch ports or place them in an unused VLAN.</li>
            <li>Manually configure access ports instead of relying on negotiation.</li>
            <li>Restrict allowed VLANs on trunk ports.</li>
            <li>Use a non-user native VLAN and avoid matching native VLANs with data VLANs.</li>
            <li>Apply inter-VLAN firewall rules based on least privilege.</li>
            <li>Monitor switch logs for unauthorized trunking or MAC changes.</li>
          </ul>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">Commands</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              show vlan brief
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              switchport mode access
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              switchport access vlan 10
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              switchport mode trunk
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              switchport trunk allowed vlan 10,20,30
            </code>
            <code className="rounded-md border border-slate-800 bg-slate-900 p-4 text-sm text-cyan-200">
              show interfaces trunk
            </code>
          </div>
        </section>

        <section className="mt-10 rounded-lg border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-2xl font-bold text-white">
            Practical Packet Tracer lab
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Create VLAN 10 for users, VLAN 20 for servers, and VLAN 99 for management.</li>
            <li>Assign switch access ports to the correct VLANs.</li>
            <li>Configure a trunk between two switches.</li>
            <li>Restrict the trunk to only required VLANs.</li>
            <li>Configure inter-VLAN routing using router-on-a-stick or a Layer 3 switch.</li>
            <li>Verify communication inside the same VLAN and between allowed VLANs.</li>
            <li>Block one VLAN-to-VLAN path and verify it fails.</li>
            <li>Perform a basic VLAN security exercise by disabling unused ports.</li>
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
            <li>VLAN means Virtual Local Area Network.</li>
            <li>Each VLAN is a separate broadcast domain.</li>
            <li>Access port carries one VLAN.</li>
            <li>Trunk port carries multiple VLANs.</li>
            <li>802.1Q tags frames on trunk links.</li>
            <li>Native VLAN handles untagged trunk traffic.</li>
            <li>Inter-VLAN routing allows VLANs to communicate.</li>
            <li>Router-on-a-stick uses router subinterfaces over a trunk.</li>
            <li>VLAN IDs range from 1 to 4094.</li>
            <li>Restrict trunk allowed VLANs for better security.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
