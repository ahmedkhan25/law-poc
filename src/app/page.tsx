import Image from "next/image";
import Link from "next/link";
import PdfCarousel, { PdfCarouselItem } from "./components/PdfCarousel";

export default function Home() {
  const items: PdfCarouselItem[] = [
    {
      title: "Sample Scheduling Order",
      docType: "Court Order (Scheduling Order)",
      filePath: "/sample-docs/Sample Scheduling Order.pdf",
      explanation:
        "Court-issued order laying out pre-trial deadlines (disclosures, discovery cutoff, motions, trial date).",
      frequencyImportance:
        "Common early in PI cases; anchors nearly all critical case dates.",
      aiChallenges: [
        "Many dates; tabular/enumerated layouts; relative phrasing and rule references.",
      ],
    },
    {
      title: "Motion (Personal Injury)",
      docType: "Motion",
      filePath: "/sample-docs/motion-personal-inj.pdf",
      explanation:
        "Formal request to the court (e.g., compel discovery) often creating response deadlines by rule.",
      frequencyImportance: "Frequent during discovery; missing responses risks sanctions.",
      aiChallenges: ["Detect trigger and timeline; separate filing/service dates from computed due date."],
    },
    {
      title: "Notice of Hearing",
      docType: "Notice",
      filePath: "/sample-docs/notice.pdf",
      explanation: "Announces date/time/topic for hearing; must be calendared.",
      frequencyImportance: "Common event notices; needs precise date/time extraction.",
      aiChallenges: ["Extract event details vs. service date; handle scanned stamps/letterheads."],
    },
    {
      title: "Plaintiff’s Interrogatories (Sample)",
      docType: "Discovery (Interrogatories)",
      filePath: "/sample-docs/sample-discovery.pdf",
      explanation: "Written questions requiring answers under oath; deadlines set by rule (e.g., 30 days).",
      frequencyImportance: "Frequent; high volume across matters.",
      aiChallenges: ["Find service date; compute due date; avoid false positives from enumerations."],
    },
    {
      title: "Personal Injury Demand Letter (Sample)",
      docType: "Correspondence (Demand Letter)",
      filePath: "/sample-docs/Sample-Personal-Injury-Demand-Letter.pdf",
      explanation: "Pre-suit letter seeking settlement with requested response date and details.",
      frequencyImportance: "Common in settlement; soft deadlines still matter.",
      aiChallenges: ["Business-letter structure; extract actions and ‘respond by’ dates."]
    }
  ];

  return (
    <div className="relative w-full">
      <video
        className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-40"
        playsInline
        autoPlay
        muted
        loop
        preload="auto"
        poster="/eco-city.png"
      >
        <source src="/video/law-bg.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-white/75 via-white/60 to-white/25" />

      <div className="relative z-10">
      <span className="absolute right-6 md:right-10 lg:right-16 top-4 text-sm text-neutral-700">Architecture Preview</span>

      <main className="px-6 md:px-10 lg:px-16 pb-8 pt-2">
        <section className="relative">
          {/* Two-column hero content */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8 items-start relative">
            <div className="order-2 lg:order-1 space-y-4 lg:mt-8">
              {/* Demo video above carousel */}
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-black">
                <video
                  className="w-full h-auto"
                  playsInline
                  autoPlay
                  muted
                  loop
                  controls
                  preload="auto"
                >
                  <source src="/video/intro.mp4" type="video/mp4" />
                </video>
              </div>
              <PdfCarousel items={items} />
            </div>
            <div className="order-1 lg:order-2 relative">
              {/* Logo positioned behind CTA */}
              <div className="absolute -bottom-10 -right-10 lg:bottom-0 lg:right-0 z-0">
                <Image
                  src="/eco-logo-trans.png"
                  alt="LegalDoc AI"
                  width={700}
                  height={700}
                  className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] opacity-50 lg:opacity-60"
                  priority
                />
              </div>
              <div className="relative z-10 rounded-3xl bg-white/90 backdrop-blur-sm shadow-2xl border border-neutral-200 p-7 md:p-10 lg:p-12">
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[var(--foreground)] max-w-[22ch]">
                  AI that intelligently processes legal documents for actionable insights
                </h1>
                <p className="mt-4 md:mt-6 text-neutral-700 text-base md:text-lg max-w-[60ch]">
                  A focused, retrieval‑augmented pipeline that ingests PDFs, extracts deadlines, obligations, 
                  and critical information, presenting actionable insights with citations and human‑in‑the‑loop review.
                </p>
                <div className="mt-6 md:mt-8 flex flex-wrap lg:flex-nowrap items-center gap-2 md:gap-3 lg:gap-2">
                  <Step n={1} />
                  <Link href="/problem" className="px-5 py-3 lg:px-6 lg:py-3.5 rounded-full bg-fuchsia-600 text-white text-base font-semibold shadow hover:bg-fuchsia-700 transition-colors whitespace-nowrap">Problem</Link>
                  <span className="text-neutral-400 text-xl hidden lg:block mx-1">→</span>
                  <Step n={2} />
                  <Link href="/overview" className="px-5 py-3 lg:px-6 lg:py-3.5 rounded-full bg-indigo-600 text-white text-base font-semibold shadow hover:bg-indigo-700 transition-colors whitespace-nowrap">Architecture</Link>
                  <span className="text-neutral-400 text-xl hidden lg:block mx-1">→</span>
                  <Step n={3} />
                  <Link href="/demo" className="px-5 py-3 lg:px-6 lg:py-3.5 rounded-full bg-purple-700 text-white text-base font-semibold shadow hover:bg-purple-800 transition-colors whitespace-nowrap">POC</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-200 mt-8">
        <div className="px-6 md:px-10 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-600">
          <div>© {new Date().getFullYear()} LegalDoc AI. Prepared by <a className="underline" href="mailto:ahmedkhan25@gmail.com">Ahmed Khan</a>. <a className="underline" href="https://www.ahmedkhan-ai.com" target="_blank" rel="noopener noreferrer">ahmedkhan-ai.com</a></div>
          <div className="flex items-center gap-4">
            <Link href="https://www.linkedin.com/in/ahmedkhan25/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.447-2.136 2.943v5.663H9.352V9h3.414v1.561h.049c.476-.9 1.637-1.852 3.368-1.852 3.604 0 4.27 2.372 4.27 5.455v6.288zM5.337 7.433c-1.144 0-2.069-.927-2.069-2.068 0-1.144.925-2.07 2.069-2.07 1.143 0 2.069.926 2.069 2.07 0 1.141-.926 2.068-2.069 2.068zM7.114 20.452H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .771 0 1.723v20.555C0 23.229.792 24 1.771 24h20.451C23.2 24 24 23.229 24 22.277V1.723C24 .771 23.2 0 22.225 0z"/></svg>
              LinkedIn
            </Link>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}

function Step({ n }: { n: number }) {
  return (
    <span className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] h-11 w-11 rounded-full bg-white border-2 border-purple-300 text-purple-700 text-lg font-semibold shadow-sm animate-pulse flex-shrink-0">
      {n}
    </span>
  );
}
