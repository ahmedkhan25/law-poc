'use client';

import Mermaid from './Mermaid';

type Card = {
  key: string;
  title: string;
  desc: string;
  diagram?: string;
};

const cards: Card[] = [
  {
    key: 'ingest',
    title: 'Secure Data & Document Ingestion',
    desc: 'Governed pipelines bring in documents, datasets, and APIs with metadata (lineage, sensitivity, license).',
    diagram: 'flowchart LR\nA[Sources: Docs, APIs, DBs, GIS]-->B[Ingestion & ETL]\nB-->C[Metadata: lineage, sensitivity, license]\nC-->D[Curated Lakehouse]'
  },
  {
    key: 'rag',
    title: 'Retriever-Augmented Generation (RAG)',
    desc: 'Embeddings and vector search find relevant chunks; prompt assembly cites sources and enforces guardrails.',
    diagram: 'flowchart LR\nQ[User Question]-->E[Embed Query]\nE-->V[Vector Search]\nV-->K[Top-k Chunks]\nK-->P[Prompt Builder + Guardrails]\nP-->L[LLM]\nL-->A[Answer + Citations]'
  },
  {
    key: 'kg',
    title: 'Knowledge Graph & Ontologies',
    desc: 'Canonical entities and relationships improve retrieval, context, and explainability across domains.',
    diagram: 'flowchart LR\nE1[Entities: City, Asset, Risk, Policy]\nE2[Relations]\nE1-- links -->E2\nE2-- enrich -->RAG[RAG Context]\nRAG-- improves -->Ans[Better Answers]'
  },
  {
    key: 'governance',
    title: 'Governance & Safety',
    desc: 'RBAC/ABAC, policy-as-code, PII redaction, and audit logs ensure compliant usage.',
    diagram: 'flowchart LR\nU[User]-->Auth[Auth/Roles]\nAuth-->Pol[Policy-as-Code]\nPol-->Gate[Safety Filters]\nGate-->Chat[Chat API]\nChat-->Log[Audit/Lineage]'
  },
  {
    key: 'delivery',
    title: 'Delivery & Integration',
    desc: 'Secure APIs, webhooks, and UI widgets connect the chat to apps, dashboards, and workflows.',
    diagram: 'flowchart LR\nChat[Chat Core]-->API[Managed APIs]\nChat-->UI[Embeddable Widget]\nChat-->Hooks[Webhooks]\nAPI-->Apps[Apps/Dashboards]'
  },
];

const endToEnd = `flowchart LR
  subgraph Ingest[Secure Ingestion]
    A[Docs/APIs/DBs/GIS]
    B[ETL + Metadata]
    A-->B
  end
  B-->C[Curated Lakehouse]

  subgraph Knowledge[Knowledge Layer]
    D[Embeddings Index]
    E[Knowledge Graph]
  end
  C-->D
  C-->E

  subgraph Chat[Closed Chat]
    Q[User Query]
    R[Retriever]
    P[Prompt Builder + Guardrails]
    L[LLM]
    S[Safety Filters]
  end
  Q-->R-->P-->L-->S-->Ans[Answer + Citations]
  D-->R
  E-->P
  S-->Audit[Audit/Lineage]
`;

export default function ClosedLLMChatbot() {
  return (
    <section className="mt-6">
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="text-xl font-semibold">Closed, Secure Chat Guided by Data & Metadata</h2>
          <p className="mt-2 text-neutral-700 max-w-prose">
            Ecoheart provides a secure, closed LLM chatbot that answers with citations from your governed data. Retriever‑Augmented Generation and a knowledge graph ensure answers are relevant, explainable, and compliant. Guardrails, policy‑as‑code, and audit trails keep usage safe.
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-3">
          <Mermaid chart={endToEnd} zoomable initialScale={0.9} />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => (
          <div key={c.key} className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
            <h3 className="font-semibold text-neutral-900">{c.title}</h3>
            <p className="mt-1 text-sm text-neutral-600">{c.desc}</p>
            {c.diagram && (
              <div className="mt-3 h-[320px]">
                <Mermaid chart={c.diagram} zoomable className="w-full h-full" initialScale={0.95} />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}


