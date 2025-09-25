"use client";

import Mermaid from "./Mermaid";

export default function DeadlineExtraction() {
  const chart = `graph TD
  LLMOut[LLM candidates] --> Merge[Merge & Score]
  RegexDates[Regex date spans] --> Merge
  Merge --> Items[Actionable Items]`;
  return (
    <section className="mt-6">
      <p className="text-neutral-700 max-w-prose">
        Extract explicit deadlines and obligations from retrieved context. Normalize dates (absolute/relative),
        capture task text and responsible party, and cross‑check against regex‑found date spans to maximize recall.
      </p>
      <div className="mt-6">
        <Mermaid chart={chart} />
      </div>
    </section>
  );
}
