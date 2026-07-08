import { learningRoles, learningTopics } from "@/data/learningTopics";
import type { ProgressState } from "@/types/progress";

type ProgressSummaryProps = {
  progress: ProgressState;
};

function percentage(completed: number, total: number) {
  return total === 0 ? 0 : Math.round((completed / total) * 100);
}

export default function ProgressSummary({ progress }: ProgressSummaryProps) {
  const completedIds = new Set(progress.completedTopicIds);
  const knownCompleted = learningTopics.filter((topic) => completedIds.has(topic.id)).length;
  const overall = percentage(knownCompleted, learningTopics.length);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-emerald-300/20 bg-emerald-400/5 p-6 shadow-lg shadow-black/20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Overall progress</p>
            <p className="mt-2 text-3xl font-bold text-white">{overall}%</p>
          </div>
          <p className="text-sm text-slate-400">{knownCompleted} of {learningTopics.length} topics</p>
        </div>
        <div className="mt-5 h-3 overflow-hidden rounded-full border border-white/5 bg-slate-900" role="progressbar" aria-label="Overall learning progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={overall}>
          <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300 transition-[width]" style={{ width: `${overall}%` }} />
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-6 shadow-lg shadow-black/20">
        <h2 className="text-xl font-bold text-white">Progress By Role</h2>
        <div className="mt-5 space-y-5">
          {learningRoles.map((role) => {
            const roleTopics = learningTopics.filter((topic) => topic.role === role);
            const roleCompleted = roleTopics.filter((topic) => completedIds.has(topic.id)).length;
            const rolePercentage = percentage(roleCompleted, roleTopics.length);

            return (
              <div key={role}>
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="font-semibold text-slate-200">{role}</span>
                  <span className="text-slate-400">{rolePercentage}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-900" role="progressbar" aria-label={`${role} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={rolePercentage}>
                  <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-300 transition-[width]" style={{ width: `${rolePercentage}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
