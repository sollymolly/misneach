import type { Metadata } from "next";
import { portfolio } from "@/lib/data";
import { PageIntro, Tag } from "@/components/ui";

export const metadata: Metadata = {
  title: "Portfolio",
};

export default function PortfolioPage() {
  return (
    <>
      <PageIntro eyebrow="Portfolio" title="The companies we back">
        We lead pre-seed and seed rounds in ambitious teams across Europe and North America, and
        stay close for the long haul.
      </PageIntro>

      <section className="container-page py-16">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {portfolio.map((c) => (
            <article key={c.name} className="flex min-h-56 flex-col bg-card p-6 transition-colors hover:bg-paper">
              <div className="flex items-center justify-between">
                <Tag tone="moss">{c.sector}</Tag>
                <span className="text-xs text-muted">{c.year}</span>
              </div>
              <h2 className="mt-auto pt-10 font-serif text-3xl font-medium tracking-tight">{c.name}</h2>
              <p className="mt-1 text-sm text-ink-soft">{c.tagline}</p>
              <p className="mt-4 text-xs text-muted">
                {c.stage} · {c.location}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
