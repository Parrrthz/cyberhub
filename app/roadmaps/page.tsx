import RoadmapCard from "../../components/RoadmapCard";
import { roadmaps } from "../../data/roadmaps";

export default function RoadmapsPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Roadmaps
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Cyber security learning roadmaps
        </h1>
        <p className="mt-5 max-w-3xl leading-7 text-slate-300">
          Use these roadmaps to understand what to learn first, what to
          practice next, and how each role becomes job-ready over time.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {roadmaps.map((roadmap) => (
            <RoadmapCard key={roadmap.slug} {...roadmap} />
          ))}
        </div>
      </section>
    </main>
  );
}
