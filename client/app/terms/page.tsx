import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions for using A2ZDownloader for educational and personal reference purposes.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPageShell title="Terms & Conditions" updatedAt="December 2026">
      <section className="space-y-2">
        <h2 className="text-base font-bold text-emerald-950 dark:text-emerald-50">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing or using A2ZDownloader, you agree to comply with these
          Terms &amp; Conditions and all applicable local, national, and
          international laws.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-emerald-950 dark:text-emerald-50">
          2. Educational Use &amp; Use at Your Own Risk
        </h2>
        <p>
          A2ZDownloader is offered strictly for educational, archival, and
          personal reference purposes. You use this website entirely at your own
          risk. You are solely responsible for ensuring that you have the legal
          right or permission from the copyright owner before downloading any
          media.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-emerald-950 dark:text-emerald-50">
          3. Prohibited Conduct
        </h2>
        <p>
          You agree not to use automated bots, scrapers, or abusive request
          volumes against our API, and not to use extracted links for copyright
          infringement, piracy, or unauthorized commercial redistribution.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-emerald-950 dark:text-emerald-50">
          4. Service Availability &amp; Disclaimer
        </h2>
        <p>
          A2ZDownloader is provided on an &ldquo;as is&rdquo; and &ldquo;as
          available&rdquo; basis without warranties of any kind. We are not
          responsible for third-party content, broken external links, or any
          damages arising from your use of the service.
        </p>
      </section>
    </LegalPageShell>
  );
}
