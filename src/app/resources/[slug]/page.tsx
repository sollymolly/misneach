import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { resources } from "@/lib/data";
import { ResourceCard, Tag } from "@/components/ui";

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const resource = resources.find((r) => r.slug === slug);
  return { title: resource?.title ?? "Resource" };
}

export default async function ResourcePage({ params }: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const resource = resources.find((r) => r.slug === slug);
  if (!resource) notFound();

  const related = resources
    .filter((r) => r.category === resource.category && r.slug !== resource.slug)
    .slice(0, 2);

  return (
    <article>
      <header className="border-b border-line">
        <div className="container-page max-w-3xl py-16">
          <Link href="/resources" className="text-sm text-muted hover:text-accent">
            ← Library
          </Link>
          <div className="mt-6 flex items-center gap-2">
            <Tag tone="accent">{resource.category}</Tag>
            <span className="text-xs text-muted">{resource.format}</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl">
            {resource.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">{resource.summary}</p>
          <p className="mt-8 text-sm text-muted">
            By <span className="text-ink">{resource.author}</span> · {resource.date} · {resource.readTime} read
          </p>
        </div>
      </header>

      {/* Body: placeholder copy to show the reading layout */}
      <div className="container-page max-w-3xl py-14">
        <div className="space-y-6 text-[1.075rem] leading-[1.8] text-ink-soft">
          <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.9] first-letter:text-accent">
            This is where the full piece lives. The layout is tuned for long-form reading: a
            comfortable measure, generous line height, and a serif display face for headings.
            Replace this placeholder with content from your CMS or MDX files.
          </p>
          <h2 className="pt-4 font-serif text-2xl font-medium text-ink">Why this matters</h2>
          <p>
            Every guide opens with the problem it solves and who it&apos;s for, so founders can
            decide in thirty seconds whether to keep reading.
          </p>
          <blockquote className="border-l-2 border-accent pl-6 font-serif text-xl italic text-ink">
            Pull quotes break up longer pieces and highlight the one idea worth remembering.
          </blockquote>
          <h2 className="pt-4 font-serif text-2xl font-medium text-ink">The playbook</h2>
          <ol className="list-decimal space-y-2 pl-6 marker:text-accent">
            <li>Step-by-step sections with clear, actionable headings.</li>
            <li>Embedded templates founders can copy into their own tools.</li>
            <li>Notes from portfolio founders who&apos;ve done it before.</li>
          </ol>
        </div>

        <aside className="mt-14 rounded-2xl border border-line bg-card p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="font-serif text-xl">Want to talk this through?</p>
            <p className="mt-1 text-sm text-muted">Book 20 minutes with {resource.author.split(" ")[0]} during office hours.</p>
          </div>
          <Link
            href="/events#office-hours"
            className="mt-4 inline-block shrink-0 rounded-full bg-ink px-5 py-2.5 text-sm text-paper hover:bg-accent sm:mt-0"
          >
            Book a slot
          </Link>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="container-page border-t border-line py-14">
          <p className="eyebrow">Keep reading</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {related.map((r) => (
              <ResourceCard key={r.slug} resource={r} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
