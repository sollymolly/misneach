import type { Metadata } from "next";
import { events, officeHours } from "@/lib/data";
import { Avatar, EventRow, PageIntro, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Events & office hours",
};

export default function EventsPage() {
  return (
    <>
      <PageIntro eyebrow="Calendar" title="Events & office hours">
        Small workshops, founder dinners, and open time with our partners. Most sessions are free
        and open to any founder.
      </PageIntro>

      <section className="container-page py-16">
        <SectionHeading eyebrow="Upcoming" title="On the calendar" />
        <div>
          {events.map((e) => (
            <EventRow key={e.title} event={e} />
          ))}
        </div>
      </section>

      <section id="office-hours" className="scroll-mt-20 bg-paper-deep">
        <div className="container-page py-20">
          <SectionHeading
            eyebrow="Office hours"
            title="Book time with a partner"
            description="No pitch required. Bring a problem you're stuck on and leave with a next step."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {officeHours.map((o) => (
              <div key={o.partner} className="flex flex-col rounded-2xl border border-line bg-card p-6">
                <div className="flex items-center gap-4">
                  <Avatar initials={o.initials} />
                  <div>
                    <p className="font-serif text-xl font-medium">{o.partner}</p>
                    <p className="text-xs text-muted">
                      {o.cadence} · {o.slots}
                    </p>
                  </div>
                </div>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-ink-soft">{o.topic}</p>
                <button
                  type="button"
                  className="mt-6 rounded-full bg-ink px-5 py-2.5 text-sm text-paper transition-colors hover:bg-accent"
                >
                  See available slots
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
