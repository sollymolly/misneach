import type { Metadata } from "next";
import Link from "next/link";
import { team } from "@/lib/data";
import { Avatar, PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Team",
};

export default function TeamPage() {
  return (
    <>
      <PageIntro eyebrow="Team" title="Operators first, investors second">
        Every partner has built a company. We spend most of our time doing the unglamorous work
        alongside founders.
      </PageIntro>

      <section className="container-page py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {team.map((m) => (
            <article key={m.name} className="flex gap-6 rounded-2xl border border-line bg-card p-6 sm:p-8">
              <Avatar initials={m.initials} size="lg" />
              <div>
                <h2 className="font-serif text-2xl font-medium">{m.name}</h2>
                <p className="text-sm text-accent">{m.role}</p>
                <p className="eyebrow mt-3">Focus · {m.focus}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{m.bio}</p>
                <Link href="/events#office-hours" className="mt-4 inline-block text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
                  Office hours →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
