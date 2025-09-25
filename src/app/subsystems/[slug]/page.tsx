"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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

type Props = { params: Promise<{ slug: string }> };

export default function SubsystemPage({ params }: Props) {
  const router = useRouter();
  const resolvedParams = use(params);
  const title = titles[resolvedParams.slug] ?? "Subsystem";
  
  // Ensure we have a consistent path
  const overviewPath = "/overview";
  
  return (
    <main className="px-6 md:px-10 lg:px-16 py-6">
      <h1 className="mb-6 text-3xl md:text-4xl font-bold">{title}</h1>
      {resolvedParams.slug === "ingestion-ocr" && <IngestionOCR />}
      {resolvedParams.slug === "classification-metadata" && <ClassificationMetadata />}
      {resolvedParams.slug === "embeddings-vector-store" && <EmbeddingsVectorStore />}
      {resolvedParams.slug === "rag" && <RAGSubsystem />}
      {resolvedParams.slug === "deadline-extraction" && <DeadlineExtraction />}
      {resolvedParams.slug === "trust-hitl" && <TrustHITL />}
      {resolvedParams.slug === "compliance-audit" && <ComplianceAudit />}
      {resolvedParams.slug === "ops-cost-scalability" && <OpsCostScalability />}
      
      <div className="mt-8 pt-8 border-t border-neutral-200">
        <Link 
          href={overviewPath}
          className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900 hover:underline transition-colors"
          onClick={(e) => {
            // Fallback navigation if Link doesn't work properly
            if (e.currentTarget.href.endsWith('/')) {
              e.preventDefault();
              router.push(overviewPath);
            }
          }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Overview
        </Link>
      </div>
    </main>
  );
}


