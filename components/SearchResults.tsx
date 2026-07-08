"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { searchCyberHub, searchIndex, type SearchResultType } from "@/data/searchIndex";

const badgeStyles: Record<SearchResultType, string> = {
  Lesson: "border-cyan-300/25 bg-cyan-400/10 text-cyan-100",
  Lab: "border-emerald-300/25 bg-emerald-400/10 text-emerald-100",
  Interview: "border-amber-300/25 bg-amber-400/10 text-amber-100",
  Tool: "border-fuchsia-300/25 bg-fuchsia-400/10 text-fuchsia-100",
  Role: "border-blue-300/25 bg-blue-400/10 text-blue-100",
};

export default function SearchResults({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [typeFilter, setTypeFilter] = useState<SearchResultType | "All">("All");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const results = useMemo(() => searchCyberHub(query), [query]);
  const featured = useMemo(() => searchIndex.filter((item) => item.type === "Role" || item.title === "Burp Suite" || item.title === "OWASP Top 10").slice(0, 8), []);
  const baseResults = query.trim() ? results : featured;
  const visibleResults = typeFilter === "All" ? baseResults : baseResults.filter((item) => item.type === typeFilter);
  const filterOptions: Array<SearchResultType | "All"> = ["All", "Lesson", "Lab", "Interview", "Tool", "Role"];

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.isContentEditable;
      if ((event.key === "/" && !typing) || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k")) {
        event.preventDefault();
        inputRef.current?.focus();
      }
      if (event.key === "Escape" && document.activeElement === inputRef.current) {
        setQuery("");
        inputRef.current?.blur();
      }
    };

    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = query.trim();
    router.replace(value ? `/search?q=${encodeURIComponent(value)}` : "/search", { scroll: false });
  };

  return (
    <div>
      <form onSubmit={submitSearch} role="search" className="sticky top-20 z-20 rounded-xl border border-cyan-300/15 bg-slate-950/90 p-2 shadow-2xl shadow-black/25 backdrop-blur-xl">
        <div className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="global-search" className="sr-only">Search CyberHub</label>
          <input
            ref={inputRef}
            id="global-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search DNS, Burp Suite, SIEM, labs, tools..."
            autoComplete="off"
            className="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/35 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-300/50 focus:ring-4 focus:ring-emerald-300/10"
          />
          <button type="submit" className="rounded-lg border border-emerald-300/35 bg-emerald-400/15 px-6 py-3 font-semibold text-emerald-100 transition hover:border-emerald-300/60 hover:bg-emerald-400/20">
            Search
          </button>
        </div>
        <p className="px-2 pb-1 pt-2 text-xs text-slate-500">Press / or Ctrl+K to focus search. Results update as you type.</p>
      </form>

      <div className="mt-4 flex flex-wrap gap-2" aria-label="Search category filters">
        {filterOptions.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setTypeFilter(type)}
            aria-pressed={typeFilter === type}
            className={`rounded-full border px-3 py-2 text-xs font-bold transition ${typeFilter === type ? "border-emerald-300/45 bg-emerald-400/15 text-emerald-100" : "border-slate-700 bg-slate-950/70 text-slate-400 hover:border-cyan-300/35 hover:text-cyan-100"}`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="mt-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">{query.trim() ? "Search results" : "Popular learning paths"}</p>
          <h2 className="mt-2 text-2xl font-bold text-white">{query.trim() ? `${visibleResults.length} result${visibleResults.length === 1 ? "" : "s"}` : "Start with a core path"}</h2>
        </div>
      </div>

      {visibleResults.length === 0 ? (
        <section className="mt-6 rounded-xl border border-dashed border-slate-700 bg-slate-950/60 px-6 py-14 text-center">
          <h2 className="text-xl font-bold text-white">No results found</h2>
          <p className="mt-3 text-sm text-slate-400">Try a broader term or choose a different category such as Lesson, Lab, Interview, Tool, or Role.</p>
        </section>
      ) : (
        <section className="mt-6 grid gap-4 md:grid-cols-2" aria-live="polite">
          {visibleResults.map((result) => (
            <Link key={result.id} href={result.href} className="group rounded-xl border border-slate-800 bg-slate-950/75 p-5 shadow-lg shadow-black/15 transition hover:border-cyan-300/35 hover:bg-cyan-400/5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{result.context}</p>
                  <h3 className="mt-2 text-xl font-bold text-white transition group-hover:text-cyan-100">{result.title}</h3>
                </div>
                <span className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-bold ${badgeStyles[result.type]}`}>{result.type}</span>
              </div>
              <p className="mt-3 line-clamp-2 leading-6 text-slate-400">{result.description}</p>
              <p className="mt-4 text-sm font-semibold text-cyan-300 transition group-hover:text-cyan-100">Open page</p>
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}
