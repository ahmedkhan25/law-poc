'use client';

import Mermaid from './Mermaid';
import { motion } from 'framer-motion';

const diagram = `flowchart LR
  subgraph Human_ETL[Human ETL & Analysis]
    A[Baseline & Analyze City Sources]
    B[Define Canonical Entities & Attributes]
    C[Map Schemas & Quality Rules]
  end

  subgraph Metadata_Layer[Reusable Smart Metadata Layer]
    D[Ontologies & Semantics]
    E[Lineage & Provenance]
    F[Sensitivity & Policy]
    G[Refresh SLAs & Quality]
  end

  subgraph Automation[AI-assisted Automation]
    H[Auto-ETL Generation]
    I[Auto Data Modeling]
    J[Continuous Learning]
  end

  A --> B --> C --> D
  D --> E
  D --> F
  D --> G
  D --> H
  H --> I --> J
  J --> H
  I --> K[Curated Datasets & APIs]
`;

export default function SmartDataMetadata() {
  return (
    <section className="relative mt-4 overflow-hidden rounded-2xl">
      <video
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-35"
        autoPlay
        muted
        loop
        playsInline
        poster="/eco-city.png"
      >
        <source src="/video/town-beach.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-white/55" />
      <motion.h2
        className="text-2xl font-bold text-neutral-900"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        Ecoheart&apos;s{' '}
        <motion.span
          className="font-extrabold italic mr-2"
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          Smarter
        </motion.span>
        <motion.span
          className="ml-1 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-fuchsia-500 to-rose-500 drop-shadow"
          style={{ display: 'inline-block' }}
          animate={{ textShadow: [
            '0 0 0 rgba(168,85,247,0.0)',
            '0 0 16px rgba(168,85,247,0.35)',
            '0 0 0 rgba(168,85,247,0.0)'
          ] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          Metadata
        </motion.span>{' '}
        layer
      </motion.h2>
      <p className="mt-2 text-neutral-700 max-w-prose">
        Ecoheart&apos;s SmarterMetadata layer adds a smart abstraction to traditional data modeling. Consultants design human‑in‑the‑loop ETL while a fit‑for‑purpose AI layer generates and evolves pipelines and schemas. As more sources are mapped, integrations get faster, data quality improves, and explainability stays first‑class—unlocking new smart‑city applications and insights.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mt-5 rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 via-fuchsia-50 to-rose-50 p-5 shadow-md"
      >
        <h2 className="text-2xl font-semibold text-neutral-900">How the Smart Metadata model works</h2>
        <div className="mt-4">
          <Mermaid
            chart={diagram}
            className="max-w-full"
            config={{ theme: 'forest', flowchart: { useMaxWidth: true, htmlLabels: true } }}
            zoomable
          />
        </div>
      </motion.div>
    </section>
  );
}


