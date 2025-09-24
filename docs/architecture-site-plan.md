# Ecoheart Architecture Site – Build Plan and Subsystem Definitions

## Objectives

- Communicate Ecoheart’s platform architecture clearly to both non-technical and technical audiences
- Provide browsable, mobile-friendly documentation with compelling visuals (Mermaid, D2, images)
- Protect access with a simple password gated by an environment variable
- Ground the structure and content in `docs/prd.md` and the pitch deck

## Target Audiences

- Non-technical stakeholders (investors, civic partners): high-level overview, mission, design philosophy, diagrams-first
- Technical stakeholders (architects, data engineers, ML engineers): detailed subsystem pages, interfaces, data flows, tech stacks

## Information Architecture (IA) and Navigation

Top-level sections (hierarchical, left-to-right in nav / stacked on mobile):

1) Home
   - Mission statement, value proposition, design principles (from `prd.md`)
   - Hero diagram: Metadata-Driven Platform overview
   - Quick links to subsystems

2) Platform Overview
   - Conceptual architecture: Data Providers → Integration & Governance → Consumers
   - Quadrant model callout (Awareness vs. Data: Discovery, Detection, Prevention, Management)

3) Subsystems (one page per module, grouped):
   - Data Lake & ETL Pipelines
   - Streaming & Real-Time Processing
   - APIs & Data Access Services (REST/GraphQL, webhooks)
   - Semantic Models & Knowledge Graph
   - Community Feedback Loop
   - Risk Scenario Engines (simulation, decision support)
   - Governance, Security & Monitoring
   - Cross-Sector Applicability (contextualization layer)

4) Roadmap
   - Implementation phases and milestones

5) Glossary & Methodology
   - Jargon control: definitions, references

6) About / Contact (optional for internal preview)

### Sitemap / Routes

- `/` – Home (mission, hero, highlights)
- `/overview` – Platform overview
- `/subsystems` – List/grid of subsystems
- `/subsystems/[slug]` – Detail page per subsystem
- `/roadmap` – Implementation roadmap
- `/glossary` – Terms
- `/login` – Password gate

## Visual & UX Principles

- Calm, editorial layout; strong typographic hierarchy; generous whitespace
- On mobile: stacked sections, collapsible details, sticky minimal nav
- Theming: light/dark with accessible contrast; Ecoheart brand colors (greens/earth neutrals)
- Components: callouts, step timelines, tabbed code/diagrams, responsive grids
- Animations: tasteful reveal/transition (Framer Motion), diagram highlight-on-hover

## Technical Stack

- Framework: Next.js 14+ (App Router) with TypeScript
- Styling: Tailwind CSS + CSS variables for theme tokens
- Content: MDX for subsystem docs (frontmatter: title, summary, diagrams, tags)
- Diagrams:
  - Mermaid: client-rendered via a `<Mermaid>` React component wrapping `mermaid` API
  - D2: pre-render to SVG during build via CLI (`d2` → `public/diagrams/*.svg`), embedded via `<Image/>` or inline `<img/>`
  - Optional: add `rehype-mermaidjs` to support Mermaid code fences directly in MDX
- Animations: Framer Motion
- Images: `next/image`
- Password gate: Next.js middleware + cookie set via server action (see Security)

## Security (Basic Password Gate)

- Env var: `ARCH_SITE_PASSWORD` holds the single shared password
- Flow:
  1) `/login` presents password form (server action checks `ARCH_SITE_PASSWORD`)
  2) On success, set `auth` cookie (HttpOnly, Secure, SameSite=Lax, configurable `maxAge`)
  3) `middleware.ts` protects all routes except `/_next`, `/public/*`, `/login`, and static assets
  4) If no valid cookie, redirect to `/login`
- Notes: Single-password gate is adequate for preview but not production-grade auth; rotate password via env; ensure no secrets leak to client

## Content Sources

- Primary: `docs/prd.md` (mission, principles, subsystems, quadrants, roadmap)
- Secondary: Pitch deck (diagrams, copy tone, value props). Extract visuals as images for the Home/Overview pages

## Subsystem Definitions (Authoritative)

Each subsystem page uses the same template: What it is; Role in platform; Inputs/Outputs; Key components; Interfaces & APIs; Governance & Security; Diagrams; Example use cases.

### 1) Metadata-Driven Platform Overview

- What: The end-to-end concept linking sources → governance/processing → consumers, orchestrated by metadata
- Role: Shared mental model; index of subsystems
- Diagram (Mermaid example):

```mermaid
flowchart LR
  subgraph Sources
    A[City GIS] -->|batch| D
    B[IoT Sensors] -->|stream| E
    C[Reports/APIs] -->|batch/stream| D
  end
  subgraph Platform[Integration & Governance]
    D[Data Lake + ETL]
    E[Streaming]
    F[Metadata Catalog]
    G[Semantic Layer]
  end
  subgraph Consumers
    H[APIs & Services]
    I[Risk Scenario Engines]
    J[Dashboards/Apps]
  end
  A --> D
  B --> E
  C --> D
  D --> H
  E --> H
  H --> I
  H --> J
  F --- D
  F --- E
  F --- H
  G --- H
```

### 2) Data Lake & ETL Pipelines

- What: Central repository for raw/processed data; batch ingestion and transformations
- Inputs: CSV/Parquet, APIs, files, reports; Outputs: curated tables, datasets
- Components: Storage, ETL orchestrator, data quality checks, metadata enrichment
- Interfaces: Batch ingestion endpoints, lineage metadata, query layer
- Diagram (D2 example):

```d2
direction: right
Sources: {
  WeatherAPI
  CityCSV
  SatelliteImagery
}
ETL: {
  Extract
  Transform
  Load
}
DataLake: {
  Raw
  Curated
}
Sources -> ETL: "connectors"
ETL -> DataLake.Raw: "land"
ETL -> DataLake.Curated: "standardize + enrich"
```

### 3) Streaming & Real-Time Processing

- What: Ingest/transform event streams; trigger alerts; write time-partitioned data
- Inputs: Sensors, webhooks; Outputs: alerts, aggregates, lake append
- Components: Event bus, stream processors, thresholds, sliding windows
- Interfaces: Subscription topics, event schemas, alert webhooks
- Diagram (Mermaid sequence):

```mermaid
sequenceDiagram
  participant Sensor
  participant Stream as Stream Bus
  participant Proc as Processor
  participant Lake as Data Lake
  participant Alert as Alerting
  Sensor->>Stream: Publish reading
  Stream->>Proc: Deliver event
  Proc->>Proc: Aggregate / threshold
  Proc-->>Alert: Send alert
  Proc-->>Lake: Append time-series
```

### 4) APIs & Data Access Services

- What: Public/private APIs to access curated datasets and insights
- Inputs: Curated data, semantic layer; Outputs: JSON/GraphQL, files, webhooks
- Components: REST/GraphQL services, auth, rate limits, caching
- Interfaces: `/api/v1/...`, GraphQL schema, webhook specs
- Diagram (D2):

```d2
APIs: {
  REST
  GraphQL
  Webhooks
}
Consumers: {
  Apps
  Partners
  Dashboards
}
Curated --> APIs
Semantic --> APIs
APIs --> Consumers
```

### 5) Semantic Models & Knowledge Graph

- What: Ontology/graph providing canonical definitions and relationships
- Inputs: Curated datasets; Outputs: enriched joins, semantic search
- Components: Ontology, entity resolution, tags, graph store
- Interfaces: Concept registry, tagging APIs, graph queries
- Diagram (Mermaid):

```mermaid
graph LR
  City-->Neighborhood
  Neighborhood-->Asset
  Risk-->Asset
  Policy-->Risk
  Dataset--tag-->Concept
```

### 6) Community Feedback Loop

- What: Crowdsourced reports and stakeholder inputs augment official data
- Inputs: Citizen/mobile app reports; Outputs: flagged events, enriched context
- Components: Intake forms, moderation, credibility scoring, fusion with sensors
- Interfaces: Submission API, moderation UI, feedback signals to models
- Diagram (Mermaid flow):

```mermaid
flowchart LR
  Citizen-->Submit[Submit Report]
  Submit-->Moderate[Moderation]
  Moderate-->Store[(Feedback Store)]
  Store-->Fuse[Analysis Fusion]
  Fuse-->Alerts
  Fuse-->Dashboards
```

### 7) Risk Scenario Engines

- What: Simulation and AI decision support with explainability
- Inputs: Historical/real-time data, external models; Outputs: scenarios, recommendations
- Components: Model registry, scenario configs, explainability, evaluation loop
- Interfaces: Scenario API, job runs, artifacts, map overlays
- Diagram (D2):

```d2
Data -> ScenarioEngine: "inputs"
Models -> ScenarioEngine: "climate, fire, hydrology"
ScenarioEngine -> Outputs: "maps, plans, alerts"
Outputs -> Review: "human-in-the-loop"
Review -> Learning: "post-event updates"
Learning -> Models: "refine"
```

### 8) Governance, Security & Monitoring

- What: Data governance, access control, audit, platform observability
- Inputs: Access policies, dataset classifications; Outputs: audit logs, compliance checks
- Components: Metadata catalog, RBAC/ABAC, lineage, monitoring dashboards
- Interfaces: Admin UI, policy-as-code, audit exports
- Diagram (Mermaid):

```mermaid
flowchart TB
  Policies-->Catalog
  Catalog-->AccessControl
  AccessControl-->APIs
  AccessControl-->Lake
  Catalog-->Lineage
  Monitoring-->Alerts
```

### 9) Cross-Sector Applicability

- What: Domain-agnostic core with sector-specific overlays (civic, ESG, etc.)
- Components: Shared ontology core, sector modules, configuration
- Deliverable: Examples contrasting city vs. corporate contexts

## Diagram Inventory

- Overview: Mermaid flowchart (above) + High-res static from pitch deck (optional)
- ETL: D2 system diagram + Mermaid flow snippet for lineage
- Streaming: Mermaid sequence + Status badges
- APIs: D2 service map + OpenAPI snippets
- Semantic: Mermaid graph + concept table
- Community: Mermaid flow + UI mock image
- Scenario: D2 pipeline + heatmap overlay example image
- Governance: Mermaid policy flow + dashboard screenshot placeholder

## Implementation Plan (Milestones)

Phase 1 – Scaffold & Gate (Day 1–2)
- Create Next.js app (App Router), Tailwind, MDX support
- Implement `/login`, server action to set cookie, and `middleware.ts` gate
- Create base layout, nav, footer; add brand styles

Phase 2 – Content Framework (Day 3–4)
- MDX content model for subsystems (`src/content/subsystems/*.mdx`)
- Build pages: `/`, `/overview`, `/subsystems`, dynamic `[slug]`
- Implement `<Mermaid>` component and D2 build script

Phase 3 – Diagrams & Visuals (Day 5–7)
- Author initial Mermaid/D2 for each subsystem (from this plan and `prd.md`)
- Export any pitch-deck diagrams as images; add responsive figures
- Add light animations and glossary

Phase 4 – Polish & Review (Day 8–9)
- Accessibility, mobile QA, copy edits for mixed audiences
- Technical accuracy pass; align terminology with `prd.md`

Phase 5 – Deploy (Day 10)
- Password-protected preview deployment (Vercel); env `ARCH_SITE_PASSWORD`

## Engineering Tasks (Backlog)

- Project setup: Next.js, Tailwind, MDX, Framer Motion
- Password gate: `/login`, server action, cookie, middleware
- Components: `Mermaid`, `Figure`, `Callout`, `Pill`, `CardGrid`, `GlossaryTerm`
- Content routing: dynamic subsystem pages; index and breadcrumbs
- D2 pipeline: `d2 src/diagrams/*.d2 public/diagrams/*.svg` via npm script
- Analytics (optional): basic privacy-friendly page views (off by default)

## Environment & Config

- `.env.local`
  - `ARCH_SITE_PASSWORD=changeme` (required)
  - Optional: `NEXT_PUBLIC_BRAND_NAME=Ecoheart`, `SITE_URL`, `THEME` tokens

## Notes on Mixed-Audience Clarity

- Each subsystem starts with a plain-English summary and an example
- “Learn more” expandable details for technical specifics
- Glossary tooltip on first use of acronyms (ETL, RBAC, etc.)

## Mapping to prd.md

- Mission, principles → Home
- Architecture overview → Overview page + hero diagram
- Core components → Subsystem pages 1–8
- Quadrant model → Overview callout
- Cross-sector applicability → Dedicated subsystem page 9
- Roadmap → Roadmap page (Phases above)

---

This plan defines the site structure, security approach, diagramming strategy, and subsystem content required to implement the Ecoheart Architecture Site as a clear, investor-friendly and engineer-credible experience.


