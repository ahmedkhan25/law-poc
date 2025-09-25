"use client";

import Mermaid from "./Mermaid";

export default function RAGSubsystem() {
  const chart = `flowchart LR
  Q[User Query] --> K[Top-k Retrieval]
  VEC[(Vectors)] --> K
  K --> P[Builder: System + JSON schema + Chunks]
  P --> LLM[LLM Inference]
  LLM --> J[Structured JSON + Citations]`;
  return (
    <section className="mt-6">
      <p className="text-neutral-700 max-w-prose">
        Retrieve top‑k chunks from the vector index and construct strict prompts to ground LLM outputs in
        cited context. Return structured results suitable for review.
      </p>
      <div className="mt-6">
        <Mermaid chart={chart} />
      </div>
    </section>
  );
}
