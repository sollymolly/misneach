"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const nav = [
  { href: "/resources", label: "Library" },
  { href: "/events", label: "Events & Office Hours" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/team", label: "Team" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="font-serif text-2xl font-semibold tracking-tight">Misneach</span>
          <span className="hidden eyebrow sm:inline">Founder Hub</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors hover:text-accent ${
                  active ? "text-ink underline decoration-accent decoration-2 underline-offset-8" : "text-ink-soft"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/events#office-hours"
            className="rounded-full bg-ink px-4 py-2 text-sm text-paper transition-colors hover:bg-accent"
          >
            Book office hours
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden rounded-md p-2 text-ink"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-line bg-paper md:hidden" aria-label="Mobile">
          <ul className="container-page flex flex-col py-4">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-serif text-xl"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
