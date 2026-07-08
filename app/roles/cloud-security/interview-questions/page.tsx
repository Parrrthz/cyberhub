import Link from "next/link";
import { ArchitecturePlaceholder, CodeBlock, ListBlock, SectionCard } from "../_components";
import { cloudInterviewQuestions } from "../_content";

export default function CloudInterviewQuestionsPage() {
  return (
    <main className="min-h-screen px-6 py-12"><article className="mx-auto max-w-7xl">
      <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Cloud Security · Interview preparation</p>
      <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">110 Cloud Security Interview Questions with Answers</h1>
      <p className="mt-5 max-w-4xl leading-7 text-slate-300">Prepare evidence-led answers across cloud models, architecture, IAM, storage, compute, networking, encryption, logs, incident response, Docker, Kubernetes, APIs, AWS, Azure, Google Cloud, and attack paths.</p>
      <div className="mt-6 flex flex-wrap gap-2">{["110 Q&A", "AWS", "Azure", "Google Cloud", "VAPT", "SOC"].map((badge) => <span key={badge} className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">{badge}</span>)}</div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <SectionCard title="Theory">Cloud interviews test whether you can connect provider architecture, shared responsibility, identity, effective access, workload security, telemetry, incident decisions, and business impact. Definitions are useful only when they lead to a defensible control or investigation step.</SectionCard>
        <SectionCard title="Why it is important">Cloud engineers and analysts work with fast-changing, API-driven environments. Strong answers name the control owner, trust boundary, evidence source, safe validation method, likely failure mode, and remediation check.</SectionCard>
        <SectionCard title="Real-world example">For a public-bucket question, distinguish anonymous access from broad authenticated or cross-account access; inspect identity and resource policies; review data events; classify the data; remove exposure; and verify monitoring, recovery, and ownership.</SectionCard>
        <SectionCard title="Real cloud scenario">A leaked CI credential assumes a deployment role, changes a function, reads a secret, and accesses storage. Explain correlation across repository, IdP, audit, serverless, secrets, data-access, and network evidence before containment.</SectionCard>
      </div>

      <section className="mt-8"><ArchitecturePlaceholder nodes={["Question and business context", "Shared-responsibility owner", "Identity and trust boundary", "Effective configuration", "Audit evidence", "Risk, fix, and validation"]} caption="Use this answer structure for scenario questions: clarify scope, map ownership, inspect effective controls, cite evidence, assess impact, and validate remediation." /></section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <SectionCard title="Commands"><div className="space-y-3">{["aws sts get-caller-identity", "az account show --output table", "gcloud auth list", "kubectl auth can-i --list"].map((command) => <code key={command} className="block overflow-x-auto rounded-lg border border-slate-800 bg-black/60 p-3 text-sm text-cyan-200">{command}</code>)}</div></SectionCard>
        <SectionCard title="Tools used"><ListBlock items={["Provider consoles and read-only CLIs", "IAM and effective-access analyzers", "Cloud audit logs and SIEM", "Asset inventory and posture management", "Architecture and threat-modeling tools"]} /></SectionCard>
      </div>

      <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><h2 className="text-2xl font-bold text-white">Example evidence</h2><div className="mt-5"><CodeBlock label="Sanitized audit timeline" lines={["2026-06-28T09:12:10Z idp sign_in user=ci-release result=success source=198.51.100.24", "2026-06-28T09:12:18Z cloud assume_role principal=ci-release role=deploy-prod session=lab-7", "2026-06-28T09:13:02Z cloud update_function role=deploy-prod resource=orders-api", "2026-06-28T09:13:31Z cloud read_secret role=orders-api resource=db-password", "2026-06-28T09:14:08Z storage object_read role=orders-api count=428"]} /></div></section>

      <section className="mt-8 rounded-2xl border border-emerald-300/20 bg-emerald-400/5 p-6"><h2 className="text-xl font-bold text-white">Practical lab</h2><p className="mt-4 leading-7 text-slate-300">Answer ten random questions aloud. For three scenario answers, draw the trust boundary, name customer and provider responsibilities, show the read-only command or log source you would use, identify a realistic misconfiguration, and finish with remediation plus validation.</p></section>

      <section className="mt-10"><h2 className="text-3xl font-bold text-white">Interview questions and answers</h2><div className="mt-6 space-y-4">{cloudInterviewQuestions.map((item, index) => <section key={`${index}-${item.question}`} className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6"><p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Question {index + 1}</p><h3 className="mt-2 text-lg font-bold text-white">{item.question}</h3><p className="mt-3 leading-7 text-slate-300">{item.answer}</p></section>)}</div></section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2"><SectionCard title="Cheat sheet"><ListBlock items={["Scope and authorization", "Service-specific shared responsibility", "Identity and effective access", "Network and data exposure", "Encryption, logs, backup, and recovery", "Evidence, impact, fix, validation, and rollback"]} /></SectionCard><SectionCard title="Summary">You now have 110 questions spanning the complete Cloud Security path. Build answers around ownership, trust boundaries, effective permissions, provider and workload evidence, safe testing, business impact, and verified remediation.</SectionCard></div>
      <Link href="/roles/cloud-security" className="mt-10 inline-flex rounded-xl border border-emerald-300/25 bg-slate-950/70 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/50 hover:bg-emerald-400/10">Back to Cloud Security Dashboard</Link>
    </article></main>
  );
}
