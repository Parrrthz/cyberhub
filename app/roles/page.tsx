import RoleCard from "../../components/Rolecard";
import { roles } from "../../data/roles";

export default function RolesPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Cyber security roles
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Choose a role and follow a practical learning path.
        </h1>
        <p className="mt-5 max-w-3xl leading-7 text-slate-300">
          CyberHub organizes cybersecurity learning by real job roles. Start
          with fundamentals, learn the tools, practice labs, and prepare for
          interviews with role-specific questions.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {roles.map((role) => (
            <RoleCard key={role.slug} {...role} />
          ))}
        </div>
      </section>
    </main>
  );
}
