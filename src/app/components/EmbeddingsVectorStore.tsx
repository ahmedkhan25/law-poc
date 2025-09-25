"use client";

import Mermaid from "./Mermaid";

export default function EmbeddingsVectorStore() {
  const chart = `flowchart TB
  T[Text] --> C[Chunker]
  C --> E[Embedder]
  E --> V[(Vector Index)]`;
  return (
    <section className="mt-6">
      <p className="text-neutral-700 max-w-prose">
        Split text into semantic chunks (\~400–800 tokens with overlap), embed them, and index into a vector store
        to enable fast semantic retrieval during RAG.
      </p>
      <div className="mt-6">
        <Mermaid chart={chart} />
      </div>
    </section>
  );
}
