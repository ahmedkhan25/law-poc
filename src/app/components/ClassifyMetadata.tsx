"use client";

import Mermaid from "./Mermaid";

export default function ClassificationMetadata() {
  const chart = `graph LR
  TXT[Document Text]
  TXT --> H[Heuristics]
  TXT --> NER[Regex/NER Dates]
  H --> META[(Metadata)]
  NER --> META`;
  return (
    <section className="mt-6">
      <p className="text-neutral-700 max-w-prose">
        Lightweight detection of document type (Order/Motion/Discovery/Email) and entity/date tagging to seed
        extraction and retrieval. Outputs doc_type, candidate date spans, and parties.
      </p>
      <div className="mt-6">
        <Mermaid chart={chart} />
      </div>
    </section>
  );
}
