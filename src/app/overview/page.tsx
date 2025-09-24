"use client";

import AnimatedProductDiagram from "../components/AnimatedProductDiagram";
import SoftGradientBackground from "../components/SoftGradientBackground";
import Link from "next/link";
import { useMemo, useState } from "react";

export default function OverviewPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredCards = useMemo(() => {
    if (activeCategory === "all") return cards;
    return cards.filter((c) => c.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <main className="relative px-6 md:px-10 lg:px-16 py-2">
      <SoftGradientBackground />
      <h1 className="text-3xl md:text-4xl font-bold">Platform Architecture</h1>
      <p className="mt-2 text-neutral-700 max-w-prose">A high-level view of Ecoheart’s data & integration layer, intelligence frameworks, and outputs.</p>

      {/* filters moved inside diagram */}

      <div className="mt-0">
        <AnimatedProductDiagram activeCategory={activeCategory} onChangeCategory={setActiveCategory} />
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
    title: "Individual App/Console",
    href: "/subsystems/individual-app-console",
    desc:
      "Mobile and web console for individuals to view insights, alerts, and take actions.",
    categories: ["outputs"],
    links: [{ href: "/subsystems/apis", label: "Access" }],
  },
  {
    title: "Closed LLM Chatbot",
    href: "/subsystems/app-chatbot",
    desc:
      "Private, scoped conversational assistant with guardrails, lineage, and policy enforcement.",
    categories: ["outputs"],
    links: [{ href: "/subsystems/decision-support", label: "Decision Support" }],
  },
  {
    title: "Data Integration",
    href: "/subsystems/data-integration",
    desc:
      "Unified data lakehouse and ETL that ingests, standardizes, and catalogs data with lineage and governance.",
    categories: ["inputs", "data"],
    links: [
      { href: "/subsystems/streaming", label: "Streaming" },
      { href: "/subsystems/apis", label: "APIs" },
    ],
  },
  {
    title: "Streaming & Sensors",
    href: "/subsystems/streaming",
    desc:
      "Real‑time ingest and processing for IoT and event data with thresholds, windows, and alerting.",
    categories: ["inputs"],
    links: [{ href: "/subsystems/data-integration", label: "Data Lake" }],
  },
  {
    title: "APIs & Access",
    href: "/subsystems/apis",
    desc:
      "REST/GraphQL and webhooks that securely expose curated datasets and insights for apps and partners.",
    categories: ["data"],
    links: [{ href: "/subsystems/decision-support", label: "Decision Support" }],
  },
  {
    title: "Semantic Models",
    href: "/subsystems/semantic-models",
    desc:
      "Ontology and knowledge graph providing shared definitions and relationships for discovery and reasoning.",
    categories: ["data"],
    links: [{ href: "/subsystems/climate-frameworks", label: "Climate Frameworks" }],
  },
  {
    title: "Risk Scenarios",
    href: "/subsystems/risk-scenarios",
    desc:
      "Simulation and AI decision support to assess exposure, rank options, and surface next best actions.",
    categories: ["data"],
    links: [
      { href: "/subsystems/impact-measurement", label: "Impact" },
      { href: "/subsystems/decision-support", label: "Decision" },
    ],
  },
  {
    title: "Decision Support",
    href: "/subsystems/decision-support",
    desc:
      "Explainable recommendations powered by models and rules, grounded in lineage and human‑in‑the‑loop.",
    categories: ["data"],
    links: [{ href: "/subsystems/governance", label: "Governance" }],
  },
  {
    title: "Governance & Security",
    href: "/subsystems/governance",
    desc:
      "RBAC/ABAC, classifications, audit, and policy‑as‑code ensuring compliant and auditable usage.",
    categories: ["data"],
    links: [{ href: "/subsystems/apis", label: "Access" }],
  },
  {
    title: "Climate Frameworks",
    href: "/subsystems/climate-frameworks",
    desc:
      "Built‑in models and playbooks for adaptation and resilience planning across time horizons.",
    categories: ["data"],
    links: [{ href: "/subsystems/semantic-models", label: "Semantic" }],
  },
  {
    title: "Impact Measurement",
    href: "/subsystems/impact-measurement",
    desc:
      "Track outcomes and ROI; publish accountability dashboards with traceable sources and assumptions.",
    categories: ["outputs"],
    links: [{ href: "/subsystems/apis", label: "Apps & Consoles" }],
  },
];


