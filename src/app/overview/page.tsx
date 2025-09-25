"use client";

import SoftGradientBackground from "../components/SoftGradientBackground";
import Link from "next/link";
import { useMemo, useState } from "react";
import LegalDocPipelineDiagram from "../components/LegalDocPipelineDiagram";

export default function OverviewPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredCards = useMemo(() => {
    if (activeCategory === "all") return cards;
    return cards.filter((c) => c.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <main className="relative px-6 md:px-10 lg:px-16 py-2">
      <SoftGradientBackground />
      <h1 className="text-3xl md:text-4xl font-bold">LegalDoc AI Architecture</h1>
      <p className="mt-2 text-neutral-700 max-w-prose">AI-first system for legal document ingestion and deadline/obligation extraction with trust and human-in-the-loop layer.</p>
      <div className="mt-5 flex justify-center">
        <Link
          href="/design"
          aria-label="Open detailed system design"
          className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
        >
          <span className="animate-pulse">Click here</span>
          <span>System Design</span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>

      {/* Clickable animated pipeline diagram */}
      <div className="mt-12 md:mt-16">
        <LegalDocPipelineDiagram />
      </div>

      <section className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCards.map((c) => (
          <article key={c.href} className="rounded-xl border border-neutral-200 bg-white shadow-sm p-5 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-[var(--foreground)]">{c.title}</h3>
              <p className="mt-2 text-sm text-neutral-700 leading-relaxed">{c.desc}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href={c.href} className="px-3 py-1.5 rounded-full text-sm bg-[var(--brand-purple,#6d28d9)] text-white">Explore</Link>
              {c.links?.map((l) => (
                <Link key={l.href} href={l.href} className="px-3 py-1.5 rounded-full text-sm border border-neutral-300">{l.label}</Link>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

type Category = "all" | "inputs" | "data" | "outputs";

const filterChips: { label: string; value: Category }[] = [
  { label: "All", value: "all" },
  { label: "Inputs", value: "inputs" },
  { label: "Data", value: "data" },
  { label: "Outputs", value: "outputs" },
];

type Card = {
  title: string;
  href: string;
  desc: string;
  categories: Exclude<Category, "all">[];
  links?: { href: string; label: string }[];
};

const cards: Card[] = [
  {
    title: "Ingestion & OCR",
    href: "/subsystems/ingestion-ocr",
    desc:
      "Accept PDFs/Word/scans; extract text via PDF parsing or OCR to produce machine‑readable content.",
    categories: ["inputs"],
    links: [{ href: "/demo", label: "POC Demo" }],
  },
  {
    title: "Classification & Metadata",
    href: "/subsystems/classification-metadata",
    desc:
      "Lightweight doc type detection and entity/date tagging to seed downstream extraction.",
    categories: ["data"],
  },
  {
    title: "Chunking, Embeddings & Vector Store",
    href: "/subsystems/embeddings-vector-store",
    desc:
      "Split text, embed chunks, and index into a vector store for fast semantic retrieval.",
    categories: ["data"],
  },
  {
    title: "Retrieval & Prompt Orchestration (RAG)",
    href: "/subsystems/rag",
    desc:
      "Retrieve top‑k context and craft strict prompts to ground LLM answers with citations.",
    categories: ["data"],
  },
  {
    title: "Deadline & Obligation Extraction",
    href: "/subsystems/deadline-extraction",
    desc:
      "Normalize dates (absolute/relative), tasks, and responsible party; cross‑check with regex dates.",
    categories: ["data"],
  },
  {
    title: "Trust, Confidence & Human‑in‑the‑Loop",
    href: "/subsystems/trust-hitl",
    desc:
      "Show confidence, surface source excerpts, and enable one‑click confirmation before calendar export.",
    categories: ["outputs"],
  },
  {
    title: "Compliance, Security & Audit",
    href: "/subsystems/compliance-audit",
    desc:
      "Explain production‑grade posture: encryption, access controls, audit logs, and data residency.",
    categories: ["data"],
  },
  {
    title: "Ops, Cost & Scalability",
    href: "/subsystems/ops-cost-scalability",
    desc:
      "Scaling to real firms with serverless pipelines; guardrails for cost and performance KPIs.",
    categories: ["data"],
  },
];


