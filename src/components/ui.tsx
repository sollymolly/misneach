import Link from "next/link";
import type { EventItem, Resource } from "@/lib/data";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 leading-relaxed text-muted">{description}</p>}
      </div>
      {action && (
        <Link href={action.href} className="shrink-0 text-sm text-accent hover:text-accent-deep">
          {action.label} →
        </Link>
      )}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-line">
      <div className="container-page py-16 sm:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium leading-[1.08] tracking-tight sm:text-6xl">
          {title}
        </h1>
        {children && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{children}</div>}
      </div>
    </section>
  );
}

export function Tag({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "accent" | "moss" }) {
  const tones = {
    default: "border-line text-ink-soft",
    accent: "border-accent/30 text-accent-deep bg-accent/5",
    moss: "border-moss/30 text-moss bg-moss/5",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function ResourceCard({ resource, large = false }: { resource: Resource; large?: boolean }) {
  return (
    <Link
      href={`/resources/${resource.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-sand hover:shadow-[0_12px_30px_-18px_rgba(31,27,22,0.35)]"
    >
      <div className="flex items-center gap-2">
        <Tag tone="accent">{resource.category}</Tag>
        <span className="text-xs text-muted">{resource.format}</span>
      </div>
      <h3
        className={`mt-4 font-serif font-medium leading-snug tracking-tight group-hover:text-accent-deep ${
          large ? "text-2xl sm:text-3xl" : "text-xl"
        }`}
      >
        {resource.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{resource.summary}</p>
      <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
        <span>{resource.author}</span>
        <span>{resource.readTime} read</span>
      </div>
    </Link>
  );
}

export function EventRow({ event }: { event: EventItem }) {
  return (
    <article className="grid grid-cols-[4.5rem_1fr] gap-5 border-b border-line py-6 sm:grid-cols-[5.5rem_1fr_auto] sm:items-center">
      <div className="text-center">
        <p className="font-serif text-4xl font-medium leading-none">{event.day}</p>
        <p className="eyebrow mt-1">{event.month}</p>
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <Tag tone={event.type === "Office Hours" ? "moss" : "default"}>{event.type}</Tag>
          <span className="text-xs text-muted">
            {event.time} · {event.location}
          </span>
        </div>
        <h3 className="mt-2 font-serif text-xl font-medium">{event.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{event.description}</p>
      </div>
      <button
        type="button"
        className="col-start-2 justify-self-start rounded-full border border-ink px-4 py-2 text-sm transition-colors hover:bg-ink hover:text-paper sm:col-start-auto sm:justify-self-end"
      >
        RSVP
      </button>
    </article>
  );
}

export function Avatar({ initials, size = "md" }: { initials: string; size?: "md" | "lg" }) {
  const s = size === "lg" ? "h-20 w-20 text-2xl" : "h-12 w-12 text-base";
  return (
    <div
      aria-hidden
      className={`${s} flex shrink-0 items-center justify-center rounded-full bg-sand font-serif font-medium text-ink`}
    >
      {initials}
    </div>
  );
}
