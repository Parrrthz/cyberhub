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
    <aside className="border-b border-cyan-300/10 bg-[#07100f]/80 px-4 py-5 backdrop-blur-xl sm:px-6">
      <div className="mx-auto max-w-7xl rounded-xl border border-cyan-300/15 bg-slate-950/60 p-4 shadow-lg shadow-black/20">
        <div className="mb-4 min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">{topic.role} · {topic.module}</p>
          <p className="mt-1 truncate text-base font-semibold text-white">{topic.title}</p>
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
