import type { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/ui";
import { ResourceBrowser } from "./resource-browser";

export const metadata: Metadata = {
  title: "Resource library",
};

export default function ResourcesPage() {
  return (
    <>
      <PageIntro eyebrow="Library" title="Guides, templates & playbooks for every stage">
        Written by our partners and the founders we work with. Search, filter, and steal anything
        that&apos;s useful.
      </PageIntro>
      <Suspense>
        <ResourceBrowser />
      </Suspense>
    </>
  );
}
