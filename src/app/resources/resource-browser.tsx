"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { categories, resources, type ResourceFormat } from "@/lib/data";
import { ResourceCard } from "@/components/ui";

const formats: ResourceFormat[] = ["Guide", "Template", "Playbook", "Essay"];

export function ResourceBrowser() {
  const params = useSearchParams();
  const initialCategory = params.get("category");

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(
    initialCategory && (categories as string[]).includes(initialCategory) ? initialCategory : null,
  );
  const [format, setFormat] = useState<ResourceFormat | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter(
      (r) =>
        (!category || r.category === category) &&
        (!format || r.format === format) &&
        (!q || `${r.title} ${r.summary} ${r.author}`.toLowerCase().includes(q)),
    );
  }, [query, category, format]);

  return (
    <section className="container-page grid gap-10 py-12 lg:grid-cols-[15rem_1fr]">
      {/* Filters */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <label htmlFor="search" className="eyebrow">
          Search
        </label>
        <input
          id="search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. cap table, hiring"
          className="mt-2 w-full rounded-full border border-line bg-card px-4 py-2.5 text-sm placeholder:text-muted/70 focus:border-accent focus:outline-none"
        />

        <p className="eyebrow mt-8">Topic</p>
        <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
          <FilterButton active={category === null} onClick={() => setCategory(null)}>
            All topics
          </FilterButton>
          {categories.map((c) => (
            <FilterButton key={c} active={category === c} onClick={() => setCategory(c)}>
              {c}
            </FilterButton>
          ))}
        </ul>

        <p className="eyebrow mt-8">Format</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {formats.map((f) => (
            <li key={f}>
              <button
                type="button"
                aria-pressed={format === f}
                onClick={() => setFormat(format === f ? null : f)}
                className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                  format === f ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
                }`}
              >
                {f}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Results */}
      <div>
        <p className="text-sm text-muted" aria-live="polite">
          {results.length} {results.length === 1 ? "resource" : "resources"}
          {category && <> in <span className="text-ink">{category}</span></>}
        </p>
        {results.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((r) => (
              <ResourceCard key={r.slug} resource={r} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-line p-12 text-center">
            <p className="font-serif text-2xl">Nothing here yet.</p>
            <p className="mt-2 text-sm text-muted">
              Try a different search, or tell us what you&apos;d like us to write next.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <li>
      <button
        type="button"
        aria-pressed={active}
        onClick={onClick}
        className={`w-full rounded-full px-3 py-1.5 text-left text-sm transition-colors lg:rounded-lg ${
          active ? "bg-ink text-paper" : "text-ink-soft hover:bg-paper-deep"
        }`}
      >
        {children}
      </button>
    </li>
  );
}
