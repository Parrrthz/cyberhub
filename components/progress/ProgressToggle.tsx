"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getTopicSequence } from "@/data/learningTopics";
import {
  createEmptyProgress,
  getTopicStatus,
  markTopicViewed,
  readProgress,
  setTopicBookmark,
  setTopicCompletion,
  subscribeToProgress,
} from "@/lib/progress";
import type { LearningTopic, ProgressState } from "@/types/progress";

type ProgressToggleProps = {
  userId: string;
  topic: LearningTopic;
};

const statusStyles = {
  "Not Started": "border-slate-600 bg-slate-800/70 text-slate-200",
  "In Progress": "border-cyan-300/30 bg-cyan-400/10 text-cyan-100",
  Completed: "border-emerald-300/30 bg-emerald-400/10 text-emerald-100",
};

export default function ProgressToggle({ userId, topic }: ProgressToggleProps) {
  const [progress, setProgress] = useState<ProgressState>(createEmptyProgress);
  const [ready, setReady] = useState(false);
  const sequence = useMemo(() => getTopicSequence(topic), [topic]);

  useEffect(() => {
    const sync = () => {
      setProgress(readProgress(userId));
      setReady(true);
    };

    markTopicViewed(userId, topic.id);
    sync();
    return subscribeToProgress(userId, sync);
  }, [topic.id, userId]);

  const completed = progress.completedTopicIds.includes(topic.id);
  const bookmarked = progress.bookmarkedTopicIds.includes(topic.id);
  const status = getTopicStatus(progress, topic.id);
  const sequenceIds = new Set(sequence.topics.map((item) => item.id));
  const completedInSequence = progress.completedTopicIds.filter((id) => sequenceIds.has(id)).length;
  const modulePercentage = sequence.topics.length === 0
    ? 0
    : Math.round((completedInSequence / sequence.topics.length) * 100);

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider ${statusStyles[status]}`}>
            {status}
          </span>
          {bookmarked && (
            <span className="rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-100">
              Bookmarked
            </span>
          )}
          <span className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-xs font-semibold text-slate-300">
            {topic.difficulty}
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-xs font-semibold text-slate-300">
            {topic.estimatedReadingTime} min read
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTopicCompletion(userId, topic.id, true)}
            disabled={!ready || completed}
            className="rounded-lg border border-emerald-300/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-100 transition hover:border-emerald-300/60 hover:bg-emerald-400/15 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Mark Complete
          </button>
          <button
            type="button"
            onClick={() => setTopicCompletion(userId, topic.id, false)}
            disabled={!ready || !completed}
            className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            Mark Incomplete
          </button>
          <button
            type="button"
            onClick={() => setTopicBookmark(userId, topic.id, !bookmarked)}
            disabled={!ready}
            aria-pressed={bookmarked}
            className={`rounded-lg border px-4 py-2 text-sm font-semibold transition disabled:cursor-wait disabled:opacity-40 ${
              bookmarked
                ? "border-amber-300/40 bg-amber-400/15 text-amber-100"
                : "border-slate-700 bg-slate-900 text-slate-200 hover:border-amber-300/40 hover:text-amber-100"
            }`}
          >
            {bookmarked ? "Remove Bookmark" : "Bookmark"}
          </button>
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between gap-4 text-xs text-slate-400">
          <span>{topic.module} progress</span>
          <span>{completedInSequence} of {sequence.topics.length} lessons · {modulePercentage}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-900" role="progressbar" aria-label={`${topic.module} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={modulePercentage}>
          <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300 transition-[width]" style={{ width: `${modulePercentage}%` }} />
        </div>
      </div>

      <nav className="grid grid-cols-2 gap-3" aria-label="Lesson navigation">
        {sequence.previous ? (
          <Link href={sequence.previous.href} className="rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-3 text-left text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-100">
            <span className="block text-xs font-normal text-slate-500">Previous Lesson</span>
            <span className="mt-1 block truncate">{sequence.previous.title}</span>
          </Link>
        ) : (
          <span className="cursor-not-allowed rounded-lg border border-slate-800 bg-slate-950/50 px-4 py-3 text-sm text-slate-600" aria-disabled="true">
            Previous Lesson
          </span>
        )}
        {sequence.next ? (
          <Link href={sequence.next.href} className="rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-3 text-right text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-100">
            <span className="block text-xs font-normal text-slate-500">Next Lesson</span>
            <span className="mt-1 block truncate">{sequence.next.title}</span>
          </Link>
        ) : (
          <span className="cursor-not-allowed rounded-lg border border-slate-800 bg-slate-950/50 px-4 py-3 text-right text-sm text-slate-600" aria-disabled="true">
            Next Lesson
          </span>
        )}
      </nav>
    </div>
  );
}
