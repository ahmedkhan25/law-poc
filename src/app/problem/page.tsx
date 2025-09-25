import Link from "next/link";
import PdfCarousel, { PdfCarouselItem } from "../components/PdfCarousel";

export default function ProblemPage() {
  const items: PdfCarouselItem[] = [
    {
      title: "Sample Scheduling Order",
      docType: "Court Order (Scheduling Order)",
      filePath: "/sample-docs/Sample Scheduling Order.pdf",
      explanation:
        "A court-issued order that lays out key pre-trial deadlines (disclosures, discovery cutoff, motion deadlines, trial date).",
      frequencyImportance:
        "Common early in civil PI cases; anchors nearly all critical case dates and drives the litigation timeline.",
      aiChallenges: [
        "Multiple dates in tabular or enumerated formats; distinguish deadlines from historical dates.",
        "Relative phrasing (e.g., within N days of service) and cross-references to rules.",
        "Scanned PDFs with stamps/headers requiring OCR and layout awareness.",
      ],
    },
    {
      title: "Motion (Personal Injury)",
      docType: "Motion",
      filePath: "/sample-docs/motion-personal-inj.pdf",
      explanation:
        "Formal request asking the court for relief (e.g., compel discovery). Often creates response deadlines by rule.",
      frequencyImportance:
        "Frequent throughout discovery; response windows carry malpractice risk if missed.",
      aiChallenges: [
        "Identify the triggering event and applicable response timeline (jurisdiction-specific).",
        "Differentiate filing/service dates vs. computed response due dates.",
        "Varying captions/sections; may include exhibits and mixed formatting.",
      ],
    },
    {
      title: "Notice of Hearing",
      docType: "Notice",
      filePath: "/sample-docs/notice.pdf",
      explanation:
        "Formal notice that announces a hearing date/time/topic to all parties and the court.",
      frequencyImportance:
        "Common in many matters; event dates must be calendared with lead times and prep tasks.",
      aiChallenges: [
        "Extract precise event date/time and time zone; handle scanned seals and letterheads.",
        "Avoid confusing service date with hearing date; capture location/virtual details if present.",
      ],
    },
    {
      title: "Plaintiff’s Interrogatories (Sample)",
      docType: "Discovery (Interrogatories)",
      filePath: "/sample-docs/sample-discovery.pdf",
      explanation:
        "Written discovery questions requiring answers under oath. Response deadlines are typically fixed by rule (e.g., 30 days).",
      frequencyImportance:
        "Frequent in PI; multiple sets across the case; large volume creates tracking burden.",
      aiChallenges: [
        "Locate the service/issuance date and map to rule-based response deadlines.",
        "Long enumerations; need to avoid treating each question date reference as a deadline.",
      ],
    },
    {
      title: "Personal Injury Demand Letter (Sample)",
      docType: "Correspondence (Demand Letter)",
      filePath: "/sample-docs/Sample-Personal-Injury-Demand-Letter.pdf",
      explanation:
        "Pre-suit letter to an insurer requesting compensation; may include a requested response date.",
      frequencyImportance:
        "Common in settlement; soft dates that can become critical if ignored.",
      aiChallenges: [
        "Business-letter format; extract requested actions and any explicit ‘respond by’ dates.",
        "Identify sender/recipient and claim context to avoid false positives.",
      ],
    },
  ];

  return (
    <main className="px-6 md:px-10 lg:px-16 py-10">
      <header>
        <h1 className="text-3xl md:text-4xl font-bold">Problem & Objectives</h1>
        <p className="mt-3 text-neutral-700 max-w-prose">
          Law firms manage hundreds of document-driven deadlines across matters. Missing a date can lead to
          sanctions, case dismissal, or malpractice exposure. This system automates the identification of
          deadlines and obligations from legal documents, presents citations for verification, and enables
          human-in-the-loop confirmation.
        </p>
      </header>

      {/* PDF carousel with explanations for each sample document */}
      <section className="mt-8">
        <h2 className="text-2xl font-semibold">Sample Documents (Preview)</h2>
        <p className="mt-2 text-neutral-700 max-w-prose">
          Browse representative PDFs used in personal injury cases. Each slide explains the document type,
          frequency and importance, and key AI extraction challenges.
        </p>
        <div className="mt-4">
          <PdfCarousel items={items} />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold">What the System Does</h2>
        <ul className="mt-3 list-disc pl-6 text-neutral-700 space-y-1 max-w-prose">
          <li>Ingests PDFs and text documents (court orders, motions, notices, discovery, correspondence, judgments).</li>
          <li>Extracts explicit deadlines, obligations, and key dates grounded in document text with citations.</li>
          <li>Normalizes absolute/relative dates and highlights responsible parties and tasks.</li>
          <li>Surfaces confidence and supports quick human confirmation before calendaring.</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">How Firms Manage Deadlines Today</h2>
        <p className="mt-2 text-neutral-700 max-w-prose">
          In practice, personal injury litigation teams and docketing staff review each incoming document to extract
          dates and tasks, then enter them into a calendaring system. Rules-based tools can compute some deadlines,
          but humans still must identify triggers in documents.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <ProblemCard
            title="Practice & Systems"
            points={[
              "Practice focus: Personal Injury litigation with high-volume matters.",
              "Systems: Docketing software (rules-based), practice management, Outlook/Google calendars.",
              "Human roles: Paralegals/docket clerks review court orders, motions, notices, discovery, correspondence.",
            ]}
          />
          <ProblemCard
            title="Why Automation is Hard"
            points={[
              "Diverse formats: text-PDFs, scanned PDFs, Word, emails; OCR quality varies.",
              "Context matters: distinguish actionable deadlines vs. historical dates; handle relative dates (e.g., within 30 days).",
              "Jurisdiction variability and ad hoc orders with unique phrasing; need citations for trust.",
            ]}
          />
          <ProblemCard
            title="Stakes of Getting it Wrong"
            points={[
              "Missed deadlines are a leading source of malpractice claims.",
              "Consequences: dismissal, sanctions, lost appeal rights, client harm.",
              "Accuracy and transparency (citations, HITL) are essential to adoption.",
            ]}
          />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Core Legal Document Types</h2>
        <p className="mt-2 text-neutral-700 max-w-prose">
          Priority types with live previews are listed first; remaining types follow.
        </p>
        {/* Preview-first cards */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.slice(0, 5).map((it) => (
            <PreviewCard key={it.filePath} title={it.docType} subtitle={it.title} href={it.filePath} />
          ))}
        </div>

        {/* Remaining descriptive cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <DocCard
            title="Judgments & Court Orders"
            why="May include compliance dates or appeal deadlines."
            format="Final judgment, sanctions order."
          />
          <DocCard
            title="Depositions & Transcripts"
            why="Usually historical dates; sometimes include scheduling directives."
            format="Transcripts and scheduling communications."
          />
          <DocCard
            title="Medical & Expert Reports"
            why="May set deadlines for exchange or rebuttal reports."
            format="Reports, letters, disclosures."
          />
          <DocCard
            title="Administrative Filings"
            why="Deadlines set by agencies (insurance, workers’ comp, government)."
            format="Forms and notices (PDF/email)."
          />
          <DocCard
            title="Calendaring / Rule‑based Deadlines"
            why="Computed from court rules (e.g., N days after service)."
            format="Rule computations, not document‑based; integrated later."
          />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Why These Matter</h2>
        <ul className="mt-3 list-disc pl-6 text-neutral-700 space-y-1 max-w-prose">
          <li>Court and scheduling orders drive the majority of critical case dates.</li>
          <li>Discovery requests and motions routinely trigger automatic response deadlines by rule.</li>
          <li>Notices set fixed event dates (hearings, depositions) that must be calendared.</li>
          <li>Correspondence contains soft deadlines that still carry risk if ignored.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">System Objectives</h2>
        <ul className="mt-3 list-disc pl-6 text-neutral-700 space-y-1 max-w-prose">
          <li>Maximize recall of explicit date/obligation mentions while minimizing false positives with citations.</li>
          <li>Provide clear provenance and confidence to support attorney verification (HITL) before calendaring.</li>
          <li>Support common practice areas starting with personal injury; expand document types iteratively.</li>
          <li>Deliver fast, reliable extraction suitable for daily workflow and future calendar integration.</li>
        </ul>
        <div className="mt-6 flex gap-3">
          <Link href="/overview" className="px-4 py-2 rounded-full bg-[var(--brand-purple)] text-white text-sm font-medium">View Architecture</Link>
          <Link href="/demo" className="px-4 py-2 rounded-full border border-neutral-300 text-sm font-medium">Try the POC</Link>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Sources</h2>
        <ul className="mt-3 list-disc pl-6 text-neutral-700 space-y-1 max-w-prose">
          <li><a className="underline" href="https://www.clio.com/blog/legal-docketing-for-law-firms/" target="_blank" rel="noopener noreferrer">What is legal docketing and why is it important for law firms? — Clio</a></li>
          <li><a className="underline" href="https://caretlegal.com/blog/malpractice-for-missed-deadlines-a-litigators-constant-fear-how-to-curb-it/" target="_blank" rel="noopener noreferrer">Missed Deadlines: A Litigator&#39;s Constant Fear — CARET Legal</a></li>
          <li><a className="underline" href="https://www.docsumo.com/blogs/ocr/legal-documents" target="_blank" rel="noopener noreferrer">How to Use OCR for Legal Documents Data Extraction — Docsumo</a></li>
          <li><a className="underline" href="https://aws.amazon.com/what-is/retrieval-augmented-generation/" target="_blank" rel="noopener noreferrer">What is RAG? Retrieval‑Augmented Generation — AWS</a></li>
          <li><a className="underline" href="https://aws.amazon.com/blogs/machine-learning/build-an-intelligent-ediscovery-solution-using-amazon-bedrock-agents/" target="_blank" rel="noopener noreferrer">Build an intelligent eDiscovery solution using Amazon Bedrock Agents — AWS</a></li>
          <li><a className="underline" href="https://www.truelaw.ai/blog/enhancing-legal-ai-with-human-in-the-loop-verification-shifting-from-automation-to-collaboration" target="_blank" rel="noopener noreferrer">Enhancing Legal AI with Human‑in‑the‑Loop Verification — TrueLaw AI</a></li>
          <li><a className="underline" href="https://www.thomsonreuters.com/en-us/posts/innovation/ai-in-the-legal-world-a-human-centric-approach/" target="_blank" rel="noopener noreferrer">AI in the Legal World: A Human‑Centric Approach — Thomson Reuters</a></li>
        </ul>
      </section>
    </main>
  );
}

function DocCard({ title, why, format }: { title: string; why: string; format: string }) {
  return (
    <article className="rounded-xl border border-neutral-200 bg-white shadow-sm p-5">
      <h4 className="text-base font-semibold text-[var(--foreground)]">{title}</h4>
      <p className="mt-2 text-sm text-neutral-700"><span className="font-medium">Why important:</span> {why}</p>
      <p className="mt-1 text-sm text-neutral-700"><span className="font-medium">Format:</span> {format}</p>
    </article>
  );
}

function PreviewCard({ title, subtitle, href }: { title: string; subtitle: string; href: string }) {
  return (
    <article className="rounded-xl border border-neutral-200 bg-white shadow-sm p-5">
      <h4 className="text-base font-semibold text-[var(--foreground)]">{title}</h4>
      <p className="mt-1 text-sm text-neutral-700">{subtitle}</p>
      <a href={href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block px-3 py-1.5 rounded-full border border-neutral-300 text-sm">Preview PDF</a>
    </article>
  );
}

function ProblemCard({ title, points }: { title: string; points: string[] }) {
  return (
    <article className="rounded-xl border border-neutral-200 bg-white shadow-sm p-5">
      <h4 className="text-base font-semibold text-[var(--foreground)]">{title}</h4>
      <ul className="mt-2 list-disc pl-5 text-sm text-neutral-700 space-y-1">
        {points.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </article>
  );
}
