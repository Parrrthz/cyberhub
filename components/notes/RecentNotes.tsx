import Link from "next/link";
import { getTopicById } from "@/data/learningTopics";
import { getRecentNotes } from "@/lib/notes";
import type { NotesState } from "@/types/notes";

export default function RecentNotes({ notes }: { notes: NotesState }) {
  const recentNotes = getRecentNotes(notes).slice(0, 6);
  const notesCount = Object.keys(notes.notes).length;

  return (
    <section className="rounded-2xl border border-amber-300/15 bg-slate-950/85 p-6 shadow-lg shadow-black/20">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">Personal study notes</p>
          <h2 className="mt-2 text-xl font-bold text-white">Recent Notes</h2>
        </div>
        <span className="rounded-full border border-amber-300/25 bg-amber-400/10 px-3 py-1 text-sm font-bold text-amber-100">{notesCount} notes</span>
      </div>

      {recentNotes.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-700 bg-slate-900/50 p-6 text-center text-sm leading-6 text-slate-400">
          Save a note on any lesson and it will appear here.
        </div>
      ) : (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {recentNotes.map((note) => {
            const topic = getTopicById(note.topicId);
            if (!topic) return null;
            return (
              <Link key={note.topicId} href={topic.href} className="group rounded-xl border border-slate-800 bg-slate-900/70 p-4 transition hover:border-amber-300/35 hover:bg-amber-400/5">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">{topic.role} · {topic.module}</p>
                <h3 className="mt-2 font-semibold text-white group-hover:text-amber-100">{topic.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-400">{note.content}</p>
                <p className="mt-3 text-xs text-slate-600">Saved {new Date(note.updatedAt).toLocaleString()}</p>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
