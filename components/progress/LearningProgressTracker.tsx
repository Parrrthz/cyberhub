"use client";

import { useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getLearningTopic } from "@/data/learningTopics";
import TopicNotes from "@/components/notes/TopicNotes";
import ProgressToggle from "./ProgressToggle";

const clerkConfigured = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

function SignedInTopicProgress({ topic }: { topic: NonNullable<ReturnType<typeof getLearningTopic>> }) {
  const { isLoaded, userId } = useAuth();

  if (!isLoaded) {
    return <p className="text-sm text-slate-400">Loading your learning progress...</p>;
  }

  if (!userId) {
    return (
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
        <span>Sign in to save notes and track your progress.</span>
        <Link href="/sign-in" className="font-semibold text-cyan-200 transition hover:text-cyan-100">Login</Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <ProgressToggle userId={userId} topic={topic} />
      <TopicNotes userId={userId} topic={topic} />
    </div>
  );
}

export default function LearningProgressTracker() {
  const pathname = usePathname();
  const topic = getLearningTopic(pathname);

  if (!topic) return null;

  return (
    <aside className="border-b border-cyan-300/10 bg-[#07100f]/88 px-4 py-5 backdrop-blur-xl sm:px-6">
      <div className="mx-auto max-w-7xl rounded-2xl border border-cyan-300/15 bg-slate-950/75 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:p-5">
        <div className="mb-4 flex min-w-0 flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">{topic.role} · {topic.module}</p>
            <p className="mt-1 truncate text-lg font-semibold text-white">{topic.title}</p>
          </div>
          <span className="w-fit rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-xs font-semibold text-slate-300">Lesson workspace</span>
        </div>
        {clerkConfigured ? (
          <SignedInTopicProgress topic={topic} />
        ) : (
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <span>Sign in to save notes and track your progress.</span>
            <Link href="/sign-in" className="font-semibold text-cyan-200 transition hover:text-cyan-100">Configure Clerk</Link>
          </div>
        )}
      </div>
    </aside>
  );
}
