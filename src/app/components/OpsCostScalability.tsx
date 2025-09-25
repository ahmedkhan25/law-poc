"use client";

export default function OpsCostScalability() {
  return (
    <section className="mt-6">
      <p className="text-neutral-700 max-w-prose">
        Outline how the system scales to real firms: serverless pipelines (OCR, embeddings, RAG), vector engines,
        per‑tenant isolation, caching, and sensible concurrency limits. Track KPIs such as ingest time, answer
        latency, and percent of items with source citations. Implement guardrails for predictable costs.
      </p>
    </section>
  );
}
