import { auth, currentUser } from "@clerk/nextjs/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import ProgressDashboard from "@/components/progress/ProgressDashboard";

const clerkConfigured = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY,
);

export default async function DashboardPage() {
  if (!clerkConfigured) {
    return (
      <main className="min-h-screen px-6 py-16">
        <section className="mx-auto max-w-2xl rounded-2xl border border-amber-300/20 bg-amber-400/5 p-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-300">Authentication setup</p>
          <h1 className="mt-3 text-3xl font-bold text-white">Add Clerk keys to open your dashboard</h1>
          <p className="mt-4 leading-7 text-slate-300">Create <code className="text-cyan-200">.env.local</code> from <code className="text-cyan-200">.env.example</code>, add both Clerk keys, and restart the server.</p>
          <Link href="/roles" className="mt-6 inline-flex rounded-xl border border-cyan-300/25 bg-cyan-400/10 px-5 py-3 font-semibold text-cyan-100 transition hover:border-cyan-300/50">Browse public lessons</Link>
        </section>
      </main>
    );
  }

  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const user = await currentUser();
  const displayName = user?.firstName || user?.fullName || user?.primaryEmailAddress?.emailAddress?.split("@")[0] || "Learner";

  return <ProgressDashboard userId={userId} displayName={displayName} />;
}
