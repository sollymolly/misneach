import Link from "next/link";
import { events, portfolio, resources } from "@/lib/data";
import { EventRow, ResourceCard, SectionHeading } from "@/components/ui";
import { NewsletterForm } from "@/components/newsletter-form";

const pillars = (["Fundraising", "Hiring", "Go-to-market", "Legal & Finance"] as const).map((title) => ({
  title,
  count: resources.filter((r) => r.category === title).length,
  href: `/resources?category=${encodeURIComponent(title)}`,
}));

export default function Home() {
  const featured = resources.filter((r) => r.featured);
  const [lead, ...rest] = featured;

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="container-page grid gap-12 py-20 sm:py-28 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">The Misneach Founder Hub</p>
            <h1 className="mt-4 font-serif text-5xl font-medium leading-[1.02] tracking-tight sm:text-7xl">
              Everything we know about building,{" "}
              <em className="font-normal text-accent">in one place.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Playbooks, templates, and hard-won lessons from our partners and portfolio founders.
              Free and open, whether we&apos;ve invested in you or not.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/resources"
                className="rounded-full bg-ink px-6 py-3 text-sm text-paper transition-colors hover:bg-accent"
              >
                Explore the library
              </Link>
              <Link
                href="/events#office-hours"
                className="rounded-full border border-ink px-6 py-3 text-sm transition-colors hover:bg-ink hover:text-paper"
              >
                Book office hours
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-6 border-t border-line pt-8 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            {[
              { k: "Guides & templates", v: "120+" },
              { k: "Founders in community", v: "640" },
              { k: "Office hours this year", v: "1,100" },
            ].map((s) => (
              <div key={s.k}>
                <dt className="eyebrow">{s.k}</dt>
                <dd className="mt-1 font-serif text-3xl font-medium sm:text-4xl">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Featured reading */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="This month"
          title="Featured reading"
          description="Our most-requested pieces, refreshed for the current market."
          action={{ href: "/resources", label: "View all resources" }}
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {lead && <ResourceCard resource={lead} large />}
          <div className="grid gap-6">
            {rest.map((r) => (
              <ResourceCard key={r.slug} resource={r} />
            ))}
          </div>
        </div>
      </section>

      {/* Browse by topic */}
      <section className="bg-paper-deep">
        <div className="container-page py-20">
          <SectionHeading eyebrow="Browse" title="Start with the problem in front of you" />
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <Link
                key={p.title}
                href={p.href}
                className="group flex min-h-44 flex-col justify-between bg-card p-6 transition-colors hover:bg-paper"
              >
                <span className="eyebrow">0{i + 1}</span>
                <div>
                  <p className="font-serif text-2xl font-medium group-hover:text-accent">{p.title}</p>
                  <p className="mt-1 text-sm text-muted">{p.count} resources →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Calendar"
          title="Upcoming events"
          action={{ href: "/events", label: "All events" }}
        />
        <div>
          {events.slice(0, 3).map((e) => (
            <EventRow key={e.title} event={e} />
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="border-y border-line bg-ink text-paper">
        <div className="container-page py-20">
          <blockquote className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-3xl font-light leading-snug sm:text-4xl">
              &ldquo;The library got me through my seed round. The office hours got me through the
              month after.&rdquo;
            </p>
            <footer className="mt-6 text-sm text-sand">
              Niamh Walsh, Founder &amp; CEO, Harrow
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Portfolio strip */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Portfolio"
          title="Founders we're proud to back"
          action={{ href: "/portfolio", label: "See the portfolio" }}
        />
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
          {portfolio.map((c) => (
            <li key={c.name}>
              <p className="font-serif text-2xl font-medium">{c.name}</p>
              <p className="mt-1 text-sm text-muted">{c.tagline}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Newsletter */}
      <section className="container-page">
        <div className="rounded-3xl border border-line bg-card px-6 py-14 sm:px-14">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow">The Monthly Letter</p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                One thoughtful email a month.
              </h2>
              <p className="mt-3 leading-relaxed text-muted">
                New playbooks, upcoming events, and what we&apos;re seeing in the market. No noise.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
