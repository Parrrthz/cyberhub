import Link from "next/link";
import AuthenticationPanel from "@/components/auth/AuthenticationPanel";

const clerkConfigured = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

export default function SignUpPage() {
  return (
    <main className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-6 py-12">
      <section className="w-full max-w-md">
        <div className="mb-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Start learning</p>
          <h1 className="mt-3 text-3xl font-bold text-white">Create your CyberHub account</h1>
          <p className="mt-3 leading-7 text-slate-400">Your account identifies you; learning progress remains local to this browser in v1.</p>
        </div>
        {clerkConfigured ? (
          <AuthenticationPanel mode="sign-up" />
        ) : (
          <div className="rounded-2xl border border-amber-300/20 bg-amber-400/5 p-6 text-center">
            <h2 className="font-bold text-white">Clerk keys required</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">Add your Clerk publishable and secret keys to <code className="text-cyan-200">.env.local</code>, then restart the development server.</p>
          </div>
        )}
        <Link href="/roles" className="mt-6 block text-center text-sm font-semibold text-slate-400 transition hover:text-cyan-200">Browse public learning paths</Link>
      </section>
    </main>
  );
}
