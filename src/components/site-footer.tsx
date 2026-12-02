import Link from "next/link";
import { NewsletterForm } from "./newsletter-form";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-paper-deep">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <p className="font-serif text-3xl font-semibold">Misneach</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            <em className="font-serif not-italic text-ink-soft">Misneach</em> is Irish for courage.
            We back founders early and share everything we learn along the way.
          </p>
          <div className="mt-6">
            <NewsletterForm compact />
          </div>
        </div>

        <div>
          <p className="eyebrow">Hub</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-accent" href="/resources">Resource library</Link></li>
            <li><Link className="hover:text-accent" href="/events">Events</Link></li>
            <li><Link className="hover:text-accent" href="/events#office-hours">Office hours</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow">Firm</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-accent" href="/portfolio">Portfolio</Link></li>
            <li><Link className="hover:text-accent" href="/team">Team</Link></li>
            <li><a className="hover:text-accent" href="mailto:hello@example.com">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>© 2026 Misneach Ventures</p>
          <p>Made for founders, with care.</p>
        </div>
      </div>
    </footer>
  );
}
