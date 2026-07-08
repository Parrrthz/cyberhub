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
  const completedCount = progress.completedTopicIds.length;
  const remainingCount = Math.max(learningTopics.length - completedCount, 0);
  const notesCount = Object.keys(notes.notes).length;
  const dailyTarget = 3;
  const todayProgress = Math.min(completedCount, dailyTarget);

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
        <div className="rounded-2xl border border-emerald-300/15 bg-[linear-gradient(135deg,rgba(16,185,129,0.10),rgba(8,15,16,0.75)_50%,rgba(34,211,238,0.07))] p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Personal learning space</p>
          <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">Welcome, {displayName}</h1>
          <p className="mt-4 max-w-3xl leading-7 text-slate-300">Continue your CyberHub learning path and review progress stored privately in this browser.</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Completed", completedCount, "topics"],
              ["Remaining", remainingCount, "topics"],
              ["Bookmarks", progress.bookmarkedTopicIds.length, "saved"],
              ["Notes", notesCount, "written"],
            ].map(([label, value, suffix]) => (
              <div key={label} className="rounded-xl border border-white/8 bg-black/20 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
                <p className="mt-2 text-2xl font-bold text-white">{value} <span className="text-sm font-medium text-slate-500">{suffix}</span></p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-cyan-300/15 bg-slate-950/80 p-6">
            <div className="flex items-center justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Today&apos;s goal</p><h2 className="mt-2 text-xl font-bold text-white">Complete {dailyTarget} lessons</h2></div><span className="text-2xl font-bold text-cyan-100">{todayProgress}/{dailyTarget}</span></div>
            <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-900" role="progressbar" aria-label="Today's learning goal" aria-valuemin={0} aria-valuemax={dailyTarget} aria-valuenow={todayProgress}><div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-300" style={{ width: `${Math.round((todayProgress / dailyTarget) * 100)}%` }} /></div>
          </section>
          <section className="rounded-2xl border border-emerald-300/15 bg-slate-950/80 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">Latest activity</p>
            <h2 className="mt-2 text-xl font-bold text-white">Your learning record is active</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">{progress.recentlyViewedTopicIds.length > 0 ? `${progress.recentlyViewedTopicIds.length} recently viewed lessons are ready to continue.` : "Open any lesson to begin building your recent activity."}</p>
          </section>
        </div>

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
