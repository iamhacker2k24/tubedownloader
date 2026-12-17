import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "DMCA & Copyright Policy",
  description:
    "DMCA and copyright compliance policy for A2ZDownloader.",
  alternates: { canonical: "/dmca" },
};

export default function DmcaPage() {
  return (
    <LegalPageShell title="DMCA & Copyright Policy" updatedAt="December 2026">
      <section className="space-y-2">
        <h2 className="text-base font-bold text-emerald-950 dark:text-emerald-50">
          1. Content Ownership
        </h2>
        <p>
          A2ZDownloader respects the intellectual property rights of creators
          and rights holders. We do not host, cache, or redistribute copyrighted
          media files on our servers.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-emerald-950 dark:text-emerald-50">
          2. How Links Work
        </h2>
        <p>
          Our service functions solely as a technical link resolver for publicly
          accessible media URLs submitted by users. All media remains hosted on
          the original third-party platform.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-emerald-950 dark:text-emerald-50">
          3. Takedown Requests
        </h2>
        <p>
          If you believe your copyrighted work is being accessed improperly,
          please also contact the originating hosting platform to remove the
          source media. For domain-level restriction requests on A2ZDownloader,
          provide the exact URL, proof of ownership, and contact details.
        </p>
      </section>
    </LegalPageShell>
  );
}
