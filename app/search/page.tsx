import SearchResults from "@/components/SearchResults";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const initialQuery = typeof params.q === "string" ? params.q : "";

  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">CyberHub Search</p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">Find your next cybersecurity lesson</h1>
        <p className="mt-5 max-w-3xl leading-7 text-slate-300">Search public lessons, role paths, labs, interview preparation, and practical tools from one place.</p>
        <div className="mt-9">
          <SearchResults initialQuery={initialQuery} />
        </div>
      </section>
    </main>
  );
}
