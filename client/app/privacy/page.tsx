import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for A2ZDownloader explaining URL processing, no media storage, and local theme preferences.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPageShell title="Privacy Policy" updatedAt="December 2026">
      <section className="space-y-2">
        <h2 className="text-base font-bold text-emerald-950 dark:text-emerald-50">
          1. Information We Process
        </h2>
        <p>
          A2ZDownloader only processes the media URL you submit in order to
          retrieve available stream links. We do not require account
          registration, and we do not collect personal names, email addresses,
          or payment details.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-emerald-950 dark:text-emerald-50">
          2. No Media Hosting or Storage
        </h2>
        <p>
          We do not download, store, or host video or audio files on our
          servers. All extracted download links point directly to the
          originating platform&apos;s content delivery servers.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-emerald-950 dark:text-emerald-50">
          3. Educational Purpose &amp; User Responsibility
        </h2>
        <p>
          This service is provided for educational, research, and personal
          reference purposes only. Any use of extracted links is strictly at
          your own risk, and we accept no liability for how third-party media is
          accessed or used.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-emerald-950 dark:text-emerald-50">
          4. Local Preferences &amp; Cookies
        </h2>
        <p>
          We store your light/dark theme preference locally in your browser
          using <code>localStorage</code>. We do not use third-party advertising
          trackers.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-emerald-950 dark:text-emerald-50">
          5. Third-Party Services
        </h2>
        <p>
          When you click a download link, your browser requests the media file
          directly from the third-party host. Their respective privacy policies
          and terms apply to that request.
        </p>
      </section>
    </LegalPageShell>
  );
}
