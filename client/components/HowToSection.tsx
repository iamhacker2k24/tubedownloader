import Image from "next/image";

const STEPS = [
  {
    step: "01",
    title: "Copy the Link",
    description:
      "Open YouTube, Instagram, Facebook, X, or any supported app and copy the video or audio URL.",
  },
  {
    step: "02",
    title: "Paste & Fetch",
    description:
      "Paste the link into the input box above and click Get Links to retrieve all available streams.",
  },
  {
    step: "03",
    title: "Pick Your Format",
    description:
      "Choose Video + Audio, Video Only, or Audio Only in your preferred resolution and click Download.",
  },
];

export function HowToSection() {
  return (
    <section id="how-it-works" className="scroll-mt-20 space-y-6">
      <div className="space-y-2 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          Simple Process
        </span>
        <h2 className="text-2xl font-extrabold tracking-tight text-emerald-950 sm:text-3xl dark:text-emerald-50">
          How to Download
        </h2>
      </div>

      <div className="grid items-center gap-6 rounded-2xl border border-emerald-200/80 bg-white p-5 shadow-xs sm:grid-cols-5 sm:p-6 dark:border-emerald-900/70 dark:bg-[#0b1913]">
        <div className="overflow-hidden rounded-xl border border-emerald-200/70 sm:col-span-2 dark:border-emerald-900/60">
          <Image
            src="/downloader-preview.jpg"
            alt="A2ZDownloader multi-format video and audio download preview"
            width={640}
            height={480}
            className="h-auto w-full object-cover"
          />
        </div>

        <div className="grid gap-3.5 sm:col-span-3">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="flex gap-3.5 rounded-xl border border-emerald-100 bg-emerald-50/40 p-4 dark:border-emerald-900/50 dark:bg-[#06100b]/70"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-xs font-extrabold text-white dark:bg-emerald-500 dark:text-emerald-950">
                {item.step}
              </span>
              <div>
                <h3 className="text-sm font-bold text-emerald-950 dark:text-emerald-50">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-emerald-800/75 dark:text-emerald-200/70">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
