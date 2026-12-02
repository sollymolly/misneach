"use client";

import { useState } from "react";

// Front-end only for now: wire to your email provider when ready.
export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p className="text-sm text-moss">
        Thanks — you&apos;re on the list. First letter arrives next month.
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className={`flex w-full gap-2 ${compact ? "flex-col sm:flex-row" : "flex-col sm:flex-row sm:max-w-md"}`}
    >
      <label htmlFor={compact ? "nl-footer" : "nl-main"} className="sr-only">
        Email address
      </label>
      <input
        id={compact ? "nl-footer" : "nl-main"}
        type="email"
        required
        placeholder="you@startup.com"
        className="min-w-0 flex-1 rounded-full border border-line bg-card px-4 py-2.5 text-sm placeholder:text-muted/70 focus:border-accent focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-full bg-ink px-5 py-2.5 text-sm text-paper transition-colors hover:bg-accent"
      >
        Subscribe
      </button>
    </form>
  );
}
