import { interviewQuestions } from "../../data/interviewQuestions";

export default function InterviewQuestionPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Interview preparation
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Cybersecurity interview questions
        </h1>
        <p className="mt-5 leading-7 text-slate-300">
          These questions focus on clear, job-ready answers. Use them for quick
          revision before VAPT, SOC, networking, cloud security, and web
          security interviews.
        </p>

        <div className="mt-10 space-y-5">
          {interviewQuestions.map((item) => (
            <article
              key={`${item.role}-${item.question}`}
              className="rounded-lg border border-slate-800 bg-slate-950 p-6"
            >
              <p className="text-sm font-medium text-cyan-300">{item.role}</p>
              <h2 className="mt-2 text-xl font-bold text-white">
                {item.question}
              </h2>
              <p className="mt-3 leading-7 text-slate-300">
                {item.shortAnswer}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
