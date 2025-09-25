"use client";

import Mermaid from "./Mermaid";

export default function IngestionOCR() {
  const chart = `sequenceDiagram
  participant User
  participant Web as Next.js UI
  participant API as /api/upload
  participant Store as Demo Store
  participant OCR as OCR/Text Extract
  User->>Web: Upload file / Select sample
  Web->>API: POST file
  API->>Store: Save bytes
  API->>OCR: Extract text (pdf-parse or OCR)
  OCR-->>API: text + pages + meta
  API-->>Web: docId
  Web->>Web: show "ready" status`;

  return (
    <section className="mt-6">
      <p className="text-neutral-700 max-w-prose">
        Accept PDFs/Word/scans and convert them to machine‑readable text using PDF parsing for text‑PDFs
        or OCR for images/scans. Capture basic metadata (pages, type guess) for downstream processing.
      </p>
      <div className="mt-6">
        <Mermaid chart={chart} zoomable />
      </div>
    </section>
  );
}
