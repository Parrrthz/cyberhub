"use client";

import { useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getTopicById } from "@/data/learningTopics";
import { createEmptyNotes, getRecentNotes, readNotes, subscribeToNotes } from "@/lib/notes";
import type { NotesState } from "@/types/notes";
import RecentNotes from "./RecentNotes";

export default function NotesLibrary() {
  const { isLoaded, userId } = useAuth();
  const [notes, setNotes] = useState<NotesState>(createEmptyNotes);

  useEffect(() => {
    if (!userId) return;
    const sync = () => setNotes(readNotes(userId));
    sync();
    return subscribeToNotes(userId, sync);
  }, [userId]);

  const groups = useMemo(() => {
    return getRecentNotes(notes).reduce<Record<string, { label: string; count: number; href: string }>>((result, note) => {
      const topic = getTopicById(note.topicId);
      if (!topic) return result;
      const key = `${topic.role}:${topic.module}`;
      const current = result[key];
      result[key] = current
        ? { ...current, count: current.count + 1 }
        : { label: `${topic.role} / ${topic.module}`, count: 1, href: topic.href };
      return result;
    }, {});
  }, [notes]);

  if (!isLoaded) {
    return <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-8 text-center text-slate-400">Loading your notes...</div>;
  }

  if (!userId) {
    return (
      <section className="rounded-xl border border-cyan-300/15 bg-cyan-400/5 p-8 text-center">
        <h2 className="text-2xl font-bold text-white">Sign in to open your notes</h2>
        <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-400">Your notes are stored privately in this browser and separated by your CyberHub account.</p>
        <Link href="/sign-in" className="mt-6 inline-flex rounded-lg border border-emerald-300/35 bg-emerald-400/15 px-5 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/60">Login to CyberHub</Link>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <RecentNotes notes={notes} />
      <section className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Organized automatically</p>
            <h2 className="mt-2 text-xl font-bold text-white">Notes by Role and Module</h2>
          </div>
          <Link href="/dashboard" className="rounded-lg border border-cyan-300/25 bg-cyan-400/5 px-4 py-2 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300/50">Open Dashboard</Link>
        </div>
        {Object.keys(groups).length === 0 ? (
          <div className="mt-5 rounded-xl border border-dashed border-slate-700 bg-slate-900/40 p-8 text-center text-sm text-slate-400">No notes yet. Open a lesson and save your first study note.</div>
        ) : (
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(groups).map(([key, group]) => (
              <Link key={key} href={group.href} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 transition hover:border-cyan-300/35 hover:bg-cyan-400/5">
                <p className="font-semibold text-white">{group.label}</p>
                <p className="mt-2 text-sm text-slate-400">{group.count} saved {group.count === 1 ? "note" : "notes"}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
