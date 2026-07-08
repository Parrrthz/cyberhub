const certifications = [
  {
    name: "CompTIA Security+",
    bestFor: "Security fundamentals, SOC basics, and entry-level interviews.",
  },
  {
    name: "eJPT",
    bestFor: "Beginner penetration testing with networking, web, and practical lab focus.",
  },
  {
    name: "PNPT",
    bestFor: "Practical penetration testing, Active Directory basics, and reporting.",
  },
  {
    name: "BTL1",
    bestFor: "Blue team fundamentals, log analysis, phishing, and incident response.",
  },
  {
    name: "AWS Security Specialty",
    bestFor: "Cloud security learners working with AWS identity, logging, and protection services.",
  },
];

export default function CertificationsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Certifications
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Cybersecurity certifications by learning goal
        </h1>
        <p className="mt-5 max-w-3xl leading-7 text-slate-300">
          Certifications are not a replacement for skill, but they can help
          structure learning and support job applications when paired with labs
          and projects.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {certifications.map((certification) => (
            <article
              key={certification.name}
              className="rounded-lg border border-slate-800 bg-slate-950 p-6"
            >
              <h2 className="text-2xl font-bold text-white">
                {certification.name}
              </h2>
              <p className="mt-3 leading-7 text-slate-300">
                {certification.bestFor}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
