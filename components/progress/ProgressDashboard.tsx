"use client";

import { useEffect, useMemo, useState } from "react";
import { learningTopics } from "@/data/learningTopics";
import { createEmptyProgress, readProgress, resetProgress, subscribeToProgress } from "@/lib/progress";
import { createEmptyNotes, readNotes, subscribeToNotes } from "@/lib/notes";
import type { NotesState } from "@/types/notes";
import type { ProgressState } from "@/types/progress";
import RecentNotes from "@/components/notes/RecentNotes";
import ContinueLearning from "./ContinueLearning";
import ProgressSummary from "./ProgressSummary";

type ProgressDashboardProps = {
  userId: string;
  displayName: string;
};

export default function ProgressDashboard({ userId, displayName }: ProgressDashboardProps) {
  const [progress, setProgress] = useState<ProgressState>(createEmptyProgress);
  const [notes, setNotes] = useState<NotesState>(createEmptyNotes);
  const [resetArmed, setResetArmed] = useState(false);

  useEffect(() => {
    const sync = () => setProgress(readProgress(userId));
    sync();
    return subscribeToProgress(userId, sync);
  }, [userId]);

  useEffect(() => {
    const sync = () => setNotes(readNotes(userId));
    sync();
    return subscribeToNotes(userId, sync);
  }, [userId]);

  const continueTopicIds = useMemo(() => {
    const completedIds = new Set(progress.completedTopicIds);
    const recentIncomplete = progress.recentlyViewedTopicIds.filter((id) => !completedIds.has(id));
    if (recentIncomplete.length > 0) return recentIncomplete;
    return learningTopics.filter((topic) => !completedIds.has(topic.id)).slice(0, 6).map((topic) => topic.id);
  }, [progress]);

  const resetAllProgress = () => {
    if (!resetArmed) {
      setResetArmed(true);
      return;
    }

    setProgress(resetProgress(userId));
    setResetArmed(false);
  };

  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Personal learning space</p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">Welcome, {displayName}</h1>
        <p className="mt-4 max-w-3xl leading-7 text-slate-300">Continue your CyberHub learning path and review progress stored privately in this browser.</p>

        <div className="mt-10 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <ProgressSummary progress={progress} />
          <div className="space-y-6">
            <ContinueLearning title="Continue Learning" topicIds={continueTopicIds} emptyMessage="Everything in the current catalog is complete. Revisit a topic or explore a new role." />
            <ContinueLearning title="Recently Viewed Topics" topicIds={progress.recentlyViewedTopicIds} emptyMessage="Open a learning topic and it will appear here." />
            <ContinueLearning title="Completed Topics" topicIds={[...progress.completedTopicIds].reverse()} emptyMessage="Mark a lesson complete to build your learning record." />
            <ContinueLearning title="Bookmarks" topicIds={[...progress.bookmarkedTopicIds].reverse()} emptyMessage="Bookmark useful lessons and they will stay ready for quick review." />
            <RecentNotes notes={notes} />
          </div>
        </div>

        <section className="mt-8 flex flex-col gap-4 rounded-2xl border border-red-300/15 bg-red-400/5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-white">Reset Progress</h2>
            <p className="mt-1 text-sm leading-6 text-slate-400">This only clears CyberHub progress for your account in this browser.</p>
          </div>
          <button type="button" onClick={resetAllProgress} onBlur={() => setResetArmed(false)} className="rounded-xl border border-red-300/25 bg-red-400/10 px-4 py-2 text-sm font-semibold text-red-100 transition hover:border-red-300/50 hover:bg-red-400/15">
            {resetArmed ? "Confirm Reset" : "Reset Progress"}
          </button>
        </section>
      </section>
    </main>
  );
}
