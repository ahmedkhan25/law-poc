import Link from "next/link";
import IngestionOCR from "../../components/IngestionOCR";
import ClassificationMetadata from "../../components/ClassifyMetadata";
import EmbeddingsVectorStore from "../../components/EmbeddingsVectorStore";
import RAGSubsystem from "../../components/RAG";
import DeadlineExtraction from "../../components/DeadlineExtraction";
import TrustHITL from "../../components/TrustHITL";
import ComplianceAudit from "../../components/ComplianceAudit";
import OpsCostScalability from "../../components/OpsCostScalability";

const titles: Record<string, string> = {
  "ingestion-ocr": "Ingestion & OCR",
  "classification-metadata": "Classification & Metadata",
  "embeddings-vector-store": "Chunking, Embeddings & Vector Store",
  "rag": "Retrieval & Prompt Orchestration (RAG)",
  "deadline-extraction": "Deadline & Obligation Extraction",
  "trust-hitl": "Trust, Confidence & Human-in-the-Loop",
  "compliance-audit": "Compliance, Security & Audit",
  "ops-cost-scalability": "Ops, Cost & Scalability",
};

type Props = { params: { slug: string } };

export default function SubsystemPage({ params }: Props) {
  const title = titles[params.slug] ?? "Subsystem";
  return (
    <main className="px-6 md:px-10 lg:px-16 py-6">
      <Link href="/overview" className="text-sm text-neutral-600 hover:underline">← Back to Overview</Link>
      <h1 className="mt-2 text-3xl md:text-4xl font-bold">{title}</h1>
      {params.slug === "ingestion-ocr" && <IngestionOCR />}
      {params.slug === "classification-metadata" && <ClassificationMetadata />}
      {params.slug === "embeddings-vector-store" && <EmbeddingsVectorStore />}
      {params.slug === "rag" && <RAGSubsystem />}
      {params.slug === "deadline-extraction" && <DeadlineExtraction />}
      {params.slug === "trust-hitl" && <TrustHITL />}
      {params.slug === "compliance-audit" && <ComplianceAudit />}
      {params.slug === "ops-cost-scalability" && <OpsCostScalability />}
    </main>
  );
}


