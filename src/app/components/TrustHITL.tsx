"use client";

import Mermaid from "./Mermaid";

export default function TrustHITL() {
  const chart = `flowchart TB
  Items[Candidate items] --> UI[Review UI]
  UI -->|confirm| Final[Confirmed deadlines/obligations]
  Items -->|low score| Flag[Needs attention]`;
  return (
    <section className="mt-6">
      <p className="text-neutral-700 max-w-prose">
        Present extracted items with confidence signals and source excerpts for human validation. Enable one‑click
        confirmation and export of the final set; clearly flag low‑confidence items for review.
      </p>
      <div className="mt-6">
        <Mermaid chart={chart} />
      </div>
    </section>
  );
}
