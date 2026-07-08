"use client";

import { useEffect, useState } from "react";
import { readNotes, saveTopicNote, subscribeToNotes } from "@/lib/notes";
import type { LearningTopic } from "@/types/progress";

export default function TopicNotes({ userId, topic }: { userId: string; topic: LearningTopic }) {
  const [content, setContent] = useState("");
  const [savedContent, setSavedContent] = useState("");
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => {
      const note = readNotes(userId).notes[topic.id];
      setContent(note?.content ?? "");
      setSavedContent(note?.content ?? "");
      setLastSaved(note?.updatedAt ?? null);
      setReady(true);
    };

    sync();
    return subscribeToNotes(userId, sync);
  }, [topic.id, userId]);

  const save = () => {
    const state = saveTopicNote(userId, topic.id, content);
    const note = state.notes[topic.id];
    setSavedContent(note?.content ?? "");
    setLastSaved(note?.updatedAt ?? null);
  };

  const unchanged = content === savedContent;

  return (
    <section className="rounded-xl border border-amber-300/15 bg-amber-400/5 p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">Private learning notes</p>
          <h2 className="mt-1 text-lg font-bold text-white">My Notes</h2>
        </div>
        <p className="text-xs text-slate-400">
          {lastSaved ? `Last saved ${new Date(lastSaved).toLocaleString()}` : "Not saved yet"}
        </p>
      </div>
      <label htmlFor={`topic-notes-${topic.id.replace(/[^a-z0-9]/gi, "-")}`} className="sr-only">My notes for {topic.title}</label>
      <textarea
        id={`topic-notes-${topic.id.replace(/[^a-z0-9]/gi, "-")}`}
        value={content}
        onChange={(event) => setContent(event.target.value)}
        rows={5}
        disabled={!ready}
        placeholder={`Write private notes about ${topic.title}...`}
        className="mt-4 w-full resize-y rounded-lg border border-slate-700 bg-slate-950/85 px-4 py-3 leading-6 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-amber-300/45 focus:ring-4 focus:ring-amber-300/10 disabled:cursor-wait disabled:opacity-50"
      />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500">Stored only in this browser for your signed-in account.</p>
        <button
          type="button"
          onClick={save}
          disabled={!ready || unchanged}
          className="rounded-lg border border-amber-300/30 bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-100 transition hover:border-amber-300/55 hover:bg-amber-400/15 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Save Notes
        </button>
      </div>
    </section>
  );
}
