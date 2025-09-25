"use client";

import Mermaid from "./Mermaid";

export default function ComplianceAudit() {
  const chart = `flowchart TB
  Policies --> Pipeline
  Policies --> Storage
  Audit --> Pipeline
  Monitoring --> Pipeline`;
  return (
    <section className="mt-6">
      <p className="text-neutral-700 max-w-prose">
        Explain production‑grade posture: encryption, access controls (RBAC/ABAC), audit logs, data residency,
        and monitoring. The public POC uses sample documents; no client data.
      </p>
      <div className="mt-6">
        <Mermaid chart={chart} />
      </div>
    </section>
  );
}
