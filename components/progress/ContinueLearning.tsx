import Link from "next/link";
import { getTopicById } from "@/data/learningTopics";

type ContinueLearningProps = {
  title: string;
  topicIds: string[];
  emptyMessage: string;
};

export default function ContinueLearning({ title, topicIds, emptyMessage }: ContinueLearningProps) {
  const topics = topicIds.map(getTopicById).filter((topic) => topic !== null).slice(0, 6);

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6 shadow-lg shadow-black/20">
      <h2 className="text-xl font-bold text-white">{title}</h2>
      {topics.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-700 bg-slate-900/50 p-6 text-center text-sm leading-6 text-slate-400">
          {emptyMessage}
        </div>
      ) : (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {topics.map((topic) => (
            <Link key={topic.id} href={topic.href} className="group rounded-xl border border-slate-800 bg-slate-900/70 p-4 transition hover:border-cyan-300/35 hover:bg-cyan-400/5">
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">{topic.role} · {topic.module}</p>
              <p className="mt-2 font-semibold text-white transition group-hover:text-cyan-100">{topic.title}</p>
              <p className="mt-2 text-xs text-slate-500">{topic.difficulty} · {topic.estimatedReadingTime} min read</p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
