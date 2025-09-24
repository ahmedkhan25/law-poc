'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Mermaid from './Mermaid';

type DataSource = {
  key: string;
  name: string;
  connect: string[];
  ingestEtl: string[];
  metadata: string[];
  useIntegration: string[];
  mermaid?: string;
};

const dataSources: DataSource[] = [
  {
    key: 'weather-data',
    name: 'Weather Data',
    connect: [
      'Forecast/observational APIs (hourly/daily)',
      'Webhooks/streams where available',
    ],
    ingestEtl: [
      'Near-real-time append to time-partitioned lake tables',
      'Unit normalization, gap-filling',
      'Spatial interpolation to neighborhoods/tiles',
    ],
    metadata: [
      'Temporal resolution, spatial grid, measurement units',
      'License, quality score, refresh SLA',
      'Source lineage; tags: ClimateIndicator, HazardDriver',
    ],
    useIntegration: [
      'Detection & Management (alerts, thresholds)',
      'Scenario Engines (heat/flood/wildfire)',
      'Risk Management & Climate Adaptation frameworks',
    ],
    mermaid:
      'flowchart LR\n  A[Connect: Weather APIs / Streams] --> B[Ingest/ETL: NRT append, normalize, interpolate]\n  B --> C[Smart Metadata: res, grid, units, SLA, lineage]\n  C --> D[Use: Alerts, Scenarios, Risk Mgmt]'
  },
  {
    key: 'web-data',
    name: 'Web Data (public web/APIs)',
    connect: [
      'REST/GraphQL/open-data portals',
      'Governed scraping where permitted',
    ],
    ingestEtl: [
      'Batch/NRT pulls; text cleanup and deduplication',
      'Geocoding; RAG chunking for documents',
    ],
    metadata: [
      'Provenance, crawl policy, license/compliance flags',
      'PII risk; semantic topics',
    ],
    useIntegration: [
      'Augments Data-in-Motion insights',
      'Feeds document corpora for Decision Intelligence',
      'Enables Solution Impact measurement',
    ],
    mermaid:
      'flowchart LR\n  A[Connect: REST/GraphQL/Portals] --> B[Ingest: Batch/NRT, clean, dedupe, geocode]\n  B --> C[Metadata: provenance, license, PII risk]\n  C --> D[Use: Insights, RAG corpora, Impact]'
  },
  {
    key: 'state-data',
    name: 'State Data',
    connect: [
      'State open data portals',
      'GIS services, regulatory feeds',
    ],
    ingestEtl: [
      'Scheduled batch ingestion',
      'Schema harmonization across agencies',
      'Geospatial reprojection to platform basemap',
    ],
    metadata: [
      'Jurisdiction, authority, update cadence',
      'Reliability tier, retention',
    ],
    useIntegration: [
      'Regulatory alignment',
      'Cross-jurisdiction analytics in Compliance & Prioritization',
    ],
    mermaid:
      'flowchart LR\n  A[Connect: State Portals/GIS] --> B[Ingest: Batch, harmonize, reproject]\n  B --> C[Metadata: jurisdiction, cadence, reliability]\n  C --> D[Use: Compliance, Cross-jurisdiction analytics]'
  },
  {
    key: 'federal-data',
    name: 'Federal Data',
    connect: [
      'National portals/APIs (stats, environment, infrastructure)',
    ],
    ingestEtl: [
      'Curated batch pipelines',
      'Unit/system normalization (imperial/metric)',
      'Reference-data joins',
    ],
    metadata: [
      'National standards mapping',
      'Confidence intervals, embargo dates',
    ],
    useIntegration: [
      'Baselines for KPIs',
      'Comparatives and scenario priors across Intelligence Layer',
    ],
    mermaid:
      'flowchart LR\n  A[Connect: National APIs] --> B[Ingest: Curated batch, normalize, join refs]\n  B --> C[Metadata: standards, CI, embargo]\n  C --> D[Use: KPI baselines, scenario priors]'
  },
  {
    key: 'best-practices',
    name: 'Best Practices Data',
    connect: [
      'Knowledge bases, standards bodies, published playbooks',
    ],
    ingestEtl: [
      'Document intake → chunking → semantic tagging',
      'Ontology linking to risks, assets, interventions',
    ],
    metadata: [
      'Versioning, publisher, applicability domain',
      'Evidence rating',
    ],
    useIntegration: [
      'Recommendations and ROI/impact justifications',
      'Anchors Solution & Social Justice frameworks',
    ],
    mermaid:
      'flowchart LR\n  A[Connect: Knowledge bases] --> B[Intake: chunk, embed, tag]\n  B --> C[Metadata: version, publisher, evidence]\n  C --> D[Use: Recommendations, ROI/Impact]'
  },
  {
    key: 'external-simulation',
    name: 'External Data Simulation',
    connect: [
      'Model/simulator endpoints (fire, flood, mobility)',
      'Job APIs',
    ],
    ingestEtl: [
      'Store inputs/outputs with run configs',
      'Raster/vector conversions; tiling for maps',
    ],
    metadata: [
      'Model name/version, parameters',
      'Run timestamps, calibration dataset, explainability artifacts',
    ],
    useIntegration: [
      'Scenario/Risk Engines evaluate what-if strategies',
      'Surface explainable recommendations',
    ],
    mermaid:
      'flowchart LR\n  A[Connect: Simulators/Jobs] --> B[Ingest: store configs, convert, tile]\n  B --> C[Metadata: model, params, calibration, XAI]\n  C --> D[Use: Scenario & Risk Engines]'
  },
  {
    key: 'external-models',
    name: 'External Data Models',
    connect: [
      'Third-party ML services, climate projections, economic models',
    ],
    ingestEtl: [
      'Batch pulls of projections',
      'Harmonize horizons and units; align to local geographies',
    ],
    metadata: [
      'Horizon, scenario (e.g., SSP/RCP)',
      'License, bias notes, lineage to publications',
    ],
    useIntegration: [
      'Enrich forward-looking Intelligence',
      'Priority Rationalization, Integrated Climate Resilience',
    ],
    mermaid:
      'flowchart LR\n  A[Connect: 3rd-party models] --> B[Ingest: projections, harmonize]\n  B --> C[Metadata: horizon, scenario, license]\n  C --> D[Use: Forward-looking Intelligence]'
  },
  {
    key: 'third-party-databases',
    name: '3rd-Party Databases',
    connect: [
      'JDBC/ODBC/REST; read-replicas',
      'CDC streams if offered',
    ],
    ingestEtl: [
      'Incremental loads; CDC → streaming topics',
      'PII minimization; schema mapping to canonical entities',
    ],
    metadata: [
      'Contract/consent; field-level sensitivity',
      'Data owner, SLA/DRI, lineage',
    ],
    useIntegration: [
      'Authoritative operational facts (assets, work orders, costs)',
      'Feeds ROI/accountability and Management actions',
    ],
    mermaid:
      'flowchart LR\n  A[Connect: JDBC/ODBC/REST] --> B[Ingest: incremental, CDC, map schema]\n  B --> C[Metadata: consent, sensitivity, owner]\n  C --> D[Use: Operational facts, ROI]'
  },
  {
    key: 'city-media',
    name: 'City Audio, Images, and Video',
    connect: [
      'Media repositories, 911 feeds, council sessions',
      'CCTV (governed)',
    ],
    ingestEtl: [
      'Speech-to-text, NER, CV detection',
      'Timestamps and geo-anchors; generate event streams',
    ],
    metadata: [
      'Modality, transcription quality',
      'Consent/policy flags, redaction status, derived events',
    ],
    useIntegration: [
      'Adds “voice of the people” and situational signals',
      'Detection and Community Feedback loops; explainable narratives',
    ],
    mermaid:
      'flowchart LR\n  A[Connect: Media/Feeds] --> B[Ingest: STT, NER, CV]\n  B --> C[Metadata: modality, quality, policy]\n  C --> D[Use: Feedback loops, narratives]'
  },
  {
    key: 'strategic-docs',
    name: 'Strategic Plans & Historic Docs',
    connect: [
      'City document portals, internal repositories',
    ],
    ingestEtl: [
      'OCR/PDF parsing, sectioning, embeddings',
      'Extract goals, budgets, KPIs; link to neighborhoods/assets',
    ],
    metadata: [
      'Document type, adopting body, effective dates',
      'Supersession chain',
    ],
    useIntegration: [
      'Aligns recommendations to official mandates',
      'Traceable plan-to-action mappings in Impact Measurement',
    ],
    mermaid:
      'flowchart LR\n  A[Connect: Document portals] --> B[Ingest: OCR, parse, embed]\n  B --> C[Metadata: type, body, dates]\n  C --> D[Use: Mandate alignment, traceability]'
  },
  {
    key: 'city-database',
    name: 'City Database (operational systems)',
    connect: [
      'Read-only API/replica',
      'Webhook events for key entities (permits, incidents)',
    ],
    ingestEtl: [
      'Daily deltas + event streams',
      'Reconcile IDs; enforce RBAC/ABAC',
    ],
    metadata: [
      'System of record; change-data provenance',
      'Sensitivity tiers; retention',
    ],
    useIntegration: [
      'Live KPIs, accountability dashboards',
      'Closed-loop interventions',
    ],
    mermaid:
      'flowchart LR\n  A[Connect: API/Replica/Webhooks] --> B[Ingest: deltas + streams]\n  B --> C[Metadata: SOR, provenance, sensitivity]\n  C --> D[Use: KPIs, interventions]'
  },
  {
    key: 'city-gis-basemap',
    name: 'City GIS Base Map',
    connect: [
      'ArcGIS/WMS/WFS/Vector tiles',
      'Cadastral and asset layers',
    ],
    ingestEtl: [
      'Tile caching; CRS normalization',
      'Topology checks; feature conflation',
    ],
    metadata: [
      'CRS, scale/zoom levels',
      'Layer lineage, update cadence',
    ],
    useIntegration: [
      'Spatial spine for joins and map products',
      'Enables neighborhood-level reasoning',
    ],
    mermaid:
      'flowchart LR\n  A[Connect: GIS services] --> B[Ingest: cache, normalize, validate]\n  B --> C[Metadata: CRS, scale, lineage]\n  C --> D[Use: Spatial joins, maps]'
  },
];

export default function DataIntegration() {
  const [activeKey, setActiveKey] = useState<string>(dataSources[0].key);
  const active = useMemo(() => dataSources.find(d => d.key === activeKey) ?? dataSources[0], [activeKey]);

  return (
    <section className="mt-6">
      <p className="text-neutral-700 max-w-prose">
        Explore how Ecoheart connects, ingests, enriches with smart metadata, and integrates each data source into the platform’s metadata-driven architecture and Intelligence Layer.
      </p>

      <Link
        href="/subsystems/smart-data-metadata"
        className="mt-4 block rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-rose-500 p-[2px] shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
      >
        <span className="flex items-center justify-between rounded-2xl bg-white/10 px-5 py-4 text-white backdrop-blur-sm">
          <span>
            <span className="font-semibold">Ecoheart Smart<span className="font-extrabold italic animate-pulse">er</span> Metadata layer</span> adds a smart abstraction to traditional data modeling with human-in-the-loop ETL and a fit-for-purpose AI layer that generates and evolves pipelines and schemas.
          </span>
          <span className="ml-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm font-medium">
            Click to learn more <span className="animate-bounce">→</span>
          </span>
        </span>
      </Link>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {dataSources.map((d) => (
          <button
            key={d.key}
            onClick={() => setActiveKey(d.key)}
            className={
              'text-left rounded-xl border p-4 transition-colors shadow-sm hover:shadow ' +
              (activeKey === d.key
                ? 'border-purple-400 bg-purple-50'
                : 'border-neutral-200 bg-white')
            }
            aria-pressed={activeKey === d.key}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium text-neutral-900">{d.name}</span>
              <span className={activeKey === d.key ? 'text-purple-500' : 'text-neutral-300'}>→</span>
            </div>
            <div className="mt-2 text-sm text-neutral-600 line-clamp-2">
              {d.useIntegration[0]}
            </div>
          </button>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold text-neutral-900">{active.name}</h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Section title="Connect" items={active.connect} />
            <Section title="Ingest & ETL" items={active.ingestEtl} className="mt-4" />
            <Section title="Smart metadata" items={active.metadata} className="mt-4" />
            <Section title="Use/Integration" items={active.useIntegration} className="mt-4" />
          </div>
          <div className="md:border-l md:pl-6 md:border-neutral-100">
            {active.mermaid ? (
              <Mermaid chart={active.mermaid} className="max-w-full" zoomable />
            ) : (
              <p className="text-sm text-neutral-500">No diagram available.</p>
            )}
          </div>
        </div>
      </div>

      <aside className="mt-6 text-xs text-neutral-500">
        Integration mechanics apply to all sources: Data Lake + Streaming; Semantic/Ontology layer; Governance; Delivery APIs/dashboards.
      </aside>
    </section>
  );
}

function Section({ title, items, className }: { title: string; items: string[]; className?: string }) {
  return (
    <div className={className}>
      <h3 className="text-sm font-semibold text-neutral-800">{title}</h3>
      <ul className="mt-2 list-disc pl-5 text-sm text-neutral-700 space-y-1">
        {items.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}


