# LegalDoc AI Architecture Site – Build Plan and Subsystem Definitions

*(POC website showcasing the Automated Document Processing system for U.S. Personal Injury practices; public site, no login.)*

## Objectives

* Clearly communicate the AI-first architecture (ingestion → OCR → RAG → deadline extraction → trust & review).
* Provide a browsable, mobile-friendly site with Mermaid diagrams for each subsystem.
* Ship a simple working POC: upload or pick a sample legal PDF → extract deadlines/obligations via a small RAG pipeline → display sources/citations in chat (CopilotKit).
* Keep everything public (no auth), with mock/demo data safe for sharing.

## Target Audiences

* **Attorneys & PMs:** What problems it solves; where it fits in workflow; risk reduction.
* **Engineers & Data folks:** Components, data flows, models, confidence scoring, ops.

---

## Information Architecture (IA) & Navigation

Top-level sections:

1. **Home**
   Mission, pain points, value prop (missed deadlines → malpractice risk), hero diagram.

2. **Platform Overview**
   End-to-end pipeline (uploads → OCR → chunk/embeds → vector search → LLM → review → calendar).

3. **Subsystems (grid + detail pages)**

   * Ingestion & OCR
   * Classification & Metadata
   * Chunking, Embeddings & Vector Store
   * Retrieval & Prompt Orchestration (RAG)
   * Deadline & Obligation Extraction
   * Trust, Confidence & Human-in-the-Loop
   * Compliance, Security & Audit
   * Ops, Cost & Scalability

4. **Demo (POC)**
   Upload or select a sample doc → chat to “extract deadlines” → confirm list with citations.

5. **Roadmap**
   MVP → production hardening → calendar integration → multi-tenant rollout.

6. **Glossary & References**
   Docketing, SOL, OCR, embeddings, vector DB, RAG, HITL, etc.

### Routes

* `/` – Home
* `/overview` – Platform overview
* `/subsystems` – Subsystems index
* `/subsystems/[slug]` – Detail page per subsystem
* `/demo` – Live POC (CopilotKit chat + upload/select sample)
* `/roadmap` – Milestones & phases
* `/glossary` – Terms

---

## Visual & UX Principles

* Clean editorial layout, large headings, rich callouts, generous whitespace.
* Light/dark theme; accessible contrast.
* Mermaid-first diagrams; hover to highlight edges; copy-to-clipboard for code.
* Subsystem pages follow a consistent template (Purpose, Inputs/Outputs, Interfaces, Risks, Diagram, “Ask the Copilot” quick prompts).
* Subtle transitions (Framer Motion) for diagram reveals.

---

## Technical Stack

* **App:** Next.js 14+ (App Router), TypeScript
* **Styling:** Tailwind CSS (+ CSS variables for theme)
* **Content:** MDX (frontmatter for title/summary/diagram snippets)
* **Diagrams:** Mermaid client-rendered via `<Mermaid />` component
* **Animations:** Framer Motion
* **Images:** `next/image`
* **POC Chat:** CopilotKit (frontend chat UI) + a minimal API route that:

  * Extracts text (for text-PDF uses pdf-parse; for scans use a stub or local Tesseract/“Not OCR’d” banner)
  * Chunks → embeds (e.g., small open embeddings) → vector search (in-memory or lightweight store)
  * Calls an LLM (choose local/dev key path) and returns structured findings with source snippets

> Note: This site is a **showcase**. The POC keeps data local/in-memory or a tiny SQLite/pgvector instance for demo; no PHI/real client docs.

---

## System Overview (Mermaid)

```mermaid
flowchart LR
  U[User Upload/Select Sample] --> S3[(File Store / Demo Bucket)]
  S3 --> OCR[OCR & Text Extract]
  OCR --> SPLIT[Chunking]
  SPLIT --> EMB[Embeddings]
  EMB --> VEC[(Vector Store)]
  Q[User Query: "What deadlines?"] --> RETRIEVE{KNN Retrieve}
  VEC --> RETRIEVE
  RETRIEVE --> LLM[LLM w/ RAG Prompt]
  LLM --> OUT[Deadlines & Obligations + Citations]
  OUT --> REVIEW[Human Review & Confirm]
  REVIEW --> CAL[Calendar Export (Future)]
```

---

## Subsystem Definitions (Authoritative)

Each page template: **What it does • Role • Inputs/Outputs • Components • Interfaces & APIs • Risks & Mitigations • Diagram • Example Prompts**

### 1) Ingestion & OCR

* **Role:** Accept PDFs/Word/scans/emails; convert to machine-readable text.
* **Inputs/Outputs:** Files → UTF-8 text + basic metadata (pages, type guess).
* **Interfaces:** `/api/upload`, drag-drop UI; for demo: “Select Sample” button.
* **Risks:** Low-quality scans; page limits; timeouts.
* **Mitigations:** Async processing for large files; quality flags; user hints.

```mermaid
sequenceDiagram
  participant User
  participant Web as Next.js UI
  participant API as /api/upload
  participant Store as Demo Store
  participant OCR as OCR/Text Extract
  User->>Web: Upload file / Select sample
  Web->>API: POST file
  API->>Store: Save bytes
  API->>OCR: Extract text
  OCR-->>API: text + pages + meta
  API-->>Web: docId
  Web->>Web: show "ready" status
```

---

### 2) Classification & Metadata

* **Role:** Lightweight doc type detection (Order/Motion/Discovery/Email).
* **Signals:** Heuristics (“It is ORDERED”, “Motion to…”) + date regex.
* **Output:** `doc_type`, candidate date spans, parties.

```mermaid
graph LR
  TXT[Document Text]
  TXT --> H[Heuristics]
  TXT --> NER[Regex/NER Dates]
  H --> META[(Metadata)]
  NER --> META
```

---

### 3) Chunking, Embeddings & Vector Store

* **Role:** Split text into semantic chunks; embed; store for retrieval.
* **Chunking:** \~400–800 tokens, overlap 50–100.
* **Vector Store:** In-memory (POC) or pgvector/OpenSearch later.

```mermaid
flowchart TB
  T[Text] --> C[Chunker]
  C --> E[Embedder]
  E --> V[(Vector Index)]
  click V "#/subsystems/vector-store" "Vector Store Details"
```

---

### 4) Retrieval & Prompt Orchestration (RAG)

* **Role:** KNN retrieve top-k chunks; craft strict prompt; call LLM; cite sources.
* **Prompt Frame:** “Extract explicit **deadlines/obligations** only from provided context. Quote source lines. Return JSON.”

```mermaid
flowchart LR
  Q[User Query] --> K[Top-k Retrieval]
  VEC[(Vectors)] --> K
  K --> P[Builder: System + JSON schema + Chunks]
  P --> LLM[LLM Inference]
  LLM --> J[Structured JSON + Citations]
```

---

### 5) Deadline & Obligation Extraction

* **Role:** Normalize dates (absolute/relative), task text, responsible party.
* **Model Mix:** LLM primary + regex cross-check for recall → confidence score.
* **Output Schema:** `{ title, date, type, source_excerpt, page, confidence }`.

```mermaid
graph TD
  LLMOut[LLM candidates] --> Merge[Merge & Score]
  RegexDates[Regex date spans] --> Merge
  Merge --> Items[Actionable Items]
```

---

### 6) Trust, Confidence & Human-in-the-Loop

* **Role:** Show confidence, surface source text, enable one-click confirm.
* **HITL UX:** Checklist of items with citations; export confirmed list.
* **Mitigations:** Low-confidence banner; “unverified” pill.

```mermaid
flowchart TB
  Items[Candidate items] --> UI[Review UI]
  UI -->|confirm| Final[Confirmed deadlines/obligations]
  Items -->|low score| Flag[Needs attention]
```

---

### 7) Compliance, Security & Audit (Showcase)

* **Role:** Explain production-grade posture (even if POC is local).
* **Topics:** Encryption, access controls, audit logs, data residency, PHI.
* **POC Note:** Public demo uses sample docs only; no client data.

```mermaid
flowchart TB
  Policies --> Pipeline
  Policies --> Storage
  Audit --> Pipeline
  Monitoring --> Pipeline
```

---

### 8) Ops, Cost & Scalability

* **Role:** How to scale to real firms; guardrails for cost.
* **Levers:** Batch OCR, async queues, Bedrock/OpenSearch, cache answers, per-tenant indices.
* **KPIs:** Avg ingest time, answer latency, % items with source, precision/recall on test set.

---

## Diagram Inventory (initial)

* **Overview:** Flowchart (above)
* **Ingestion & OCR:** Sequence diagram
* **Vectorization:** Flowchart
* **RAG:** Flowchart
* **Extraction Merge/Score:** Graph
* **HITL:** Flowchart
* **Compliance/Ops:** Simplified governance flows

---

## POC Demo Specifications

**User Flow**

1. Go to `/demo`.
2. Choose a **provided sample** (e.g., “Scheduling Order – Sample”) *or* upload your own test PDF.
3. Click **“Extract deadlines & obligations.”**
4. Copilot chat streams findings; a **Review panel** lists items with citations (line + page).
5. Click **“Confirm”** on items (simulates HITL). Optionally **download JSON**.

**Engineering Notes**

* For uploads: use text-PDFs for best results; show “OCR not enabled in public demo” if image-only.
* Embeddings: small footprint model; store vectors in memory (e.g., `hnswlib`) or SQLite+pgvector for repeatable runs.
* LLM: configurable provider; keep responses short; enforce JSON schema in prompt.
* No authentication; emphasize demo safety text.

---

## Implementation Plan (Phases)

**Phase 1 – Scaffold (Day 1)**

* Next.js (App Router), TS, Tailwind, MDX.
* Layout, navbar, footer, dark mode toggle.
* `<Mermaid />` component (init mermaid, render code blocks).

**Phase 2 – Content Framework (Day 2)**

* MDX content for `/overview`, `/subsystems`, `[slug]`, `/roadmap`, `/glossary`.
* Subsystem template component with consistent sections and an embedded Mermaid block.

**Phase 3 – Diagrams & Copy (Days 3–4)**

* Author first-pass Mermaid diagrams for each subsystem.
* Fill concise copy for mixed audiences; glossary terms.

**Phase 4 – POC Demo (Days 5–6)**

* `/demo` page with CopilotKit chat.
* API routes:

  * `POST /api/upload` → store file (tmp) → extract text (pdf-parse); if image PDF, show OCR-disabled note.
  * `POST /api/index` → chunk + embed + in-memory index keyed by `docId`.
  * `POST /api/ask` → retrieve top-k → build prompt → call LLM → return structured items + citations.
* Review checklist UI with confirm toggles; “Download JSON”.

**Phase 5 – Polish & Deploy (Day 7)**

* Accessibility pass, mobile QA, empty states, error toasts.
* Deploy to Vercel (public). No secrets in client bundle; provider keys via server only.

---

## Engineering Tasks (Backlog)

* Setup: Next.js, Tailwind, MDX, Mermaid component, Framer Motion.
* Content: MDX pages & frontmatter; subsystem template.
* Demo:

  * File dropzone + sample picker.
  * PDF text extraction (pdf-parse). (Optional stretch: client-side Tesseract for small images.)
  * Chunker (token-length aware), embedder (small model), in-memory vector index.
  * RAG API route (retrieve → prompt → LLM).
  * Review checklist with citation tooltips; JSON export.
* Observability: simple console/server logs; request timing.
* Copy/UX: glossary tooltips; “What could go wrong?” callouts.

---

## Environment & Config

* `.env.local` (server read only):

  * `LLM_PROVIDER=` (e.g., OPENAI | …)
  * `LLM_API_KEY=...`
  * `EMBEDDINGS_PROVIDER=` (or reuse same)
  * `NEXT_PUBLIC_SITE_NAME="LegalDoc AI"`
* **No auth** variables; site is public.

---

## Example Prompts (wired into the POC)

* “List **all explicit deadlines** and obligations in this document. For each, provide: title, date (ISO), who is responsible, and a 1–2 sentence source excerpt with page number. **Use only the provided text**; if uncertain, mark confidence low.”
* “Find any **relative deadlines** (e.g., ‘within 30 days’). Normalize relative dates if a trigger date exists in context; otherwise mark as relative.”

---

## Roadmap (Post-POC)

* **OCR for scans** (server-side, queued).
* **Confidence model** (regex/date proximity + modal verbs) and per-item scoring.
* **Calendar integration** (Outlook/Google, .ics export).
* **Multi-doc / per-case** indexing & filtering; simple case switcher.
* **Production posture**: Bedrock OCR/LLM, OpenSearch vector engine, S3 + Step Functions, audit logs, tenant isolation.

---

## Mapping to the Supio Challenge

* **Domain Understanding:** Home/Overview copy explains personal injury deadline risk & docketing pain.
* **Technical Architecture:** Overview + subsystem pages (with Mermaid) visualize the AI-first pipeline.
* **Production Considerations:** Compliance/Ops pages outline trust, HITL, scale, cost.
* **Bonus:** `/demo` shows a working chat + extraction with citations.

---

If you want, I can spin up the MDX skeleton (routes + Mermaid component) and drop in the diagrams and demo page structure so you can paste directly into your repo.
