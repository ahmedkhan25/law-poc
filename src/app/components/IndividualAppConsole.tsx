'use client';

import Link from 'next/link';
import Mermaid from './Mermaid';

type AppCard = {
  key: string;
  title: string;
  desc: string;
  diagram?: string;
};

const apps: AppCard[] = [
  {
    key: 'alerts',
    title: 'Hazard Alerts App',
    desc: 'Citizen-facing alerts for floods, fires, heat and more with explainable thresholds.',
    diagram: 'flowchart LR\nA[Hazard Feeds]-->B[Rules/Thresholds]\nB-->C[Alert Topics]\nC-->D[Push + SMS + Email]\nB-->E[Explainability Cards]' 
  },
  {
    key: 'dashboards',
    title: 'Civic Dashboards',
    desc: 'Operational dashboards for departments with KPIs, ROI, and lineage.',
    diagram: 'flowchart LR\nA[Curated Datasets]-->B[Department KPIs]\nB-->C[Role-based Views]\nC-->D[Audit & Lineage]'
  },
  {
    key: 'assist',
    title: 'Assisted Workflows',
    desc: 'Guided flows for service requests and inspections with AI helpers.',
    diagram: 'flowchart LR\nA[Citizen/Staff Input]-->B[Workflow Engine]\nB-->C[AI Assist]\nC-->D[Actions & Tickets]'
  },
];

export default function IndividualAppConsole() {
  return (
    <section className="mt-6">
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="text-xl font-semibold">Build fit‑for‑purpose apps and dashboards</h2>
          <p className="mt-2 text-neutral-700 max-w-prose">
            Ecoheart enables communities to rapidly create focused apps and dashboards for residents and government employees.
            Bring your data, apply guardrails and metadata, then ship experiences for specific hazards, neighborhoods, and roles.
          </p>
          <div className="mt-4 flex gap-3">
            <Link href="https://www.figma.com/make/sHR50MB3nfNSXs3QiOnyqg/Heat-Wave-Alert-System?node-id=0-1&p=f&t=iPTMupCRFuhz0TdL-0&fullscreen=1" target="_blank" className="rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm shadow-sm">🔥 Wildfire Alerts (mock)</Link>
            <Link href="https://www.figma.com/make/sHR50MB3nfNSXs3QiOnyqg/Heat-Wave-Alert-System?node-id=0-1&p=f&t=ZYG8iCjp7jewpcVV-0&fullscreen=1" target="_blank" className="rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm shadow-sm">🌡️ Heat Advisory (mock)</Link>
          </div>
        </div>
        <div className="relative rounded-xl overflow-hidden border border-neutral-200 shadow-sm">
          <video className="w-full h-full object-cover" autoPlay muted loop playsInline poster="/eco-city.png">
            <source src="/video/split-fire-flood.mp4" type="video/mp4" />
            <source src="/video/video-intro2.mp4" type="video/mp4" />
            <source src="/video/video-intro1.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-x-3 bottom-3">
            <div className="rounded-2xl bg-gradient-to-r from-purple-600/70 via-fuchsia-500/70 to-rose-500/70 backdrop-blur-sm text-white px-4 py-3 shadow">
              <div className="text-sm md:text-base font-semibold">Use Ecoheart to make apps for critical climate and operational needs</div>
              <div className="mt-0.5 text-xs opacity-90">Floods • Wildfires • Heat • Congestion • Community Issues</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {apps.map((a) => (
          <div key={a.key} className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
            <h3 className="font-semibold text-neutral-900">{a.title}</h3>
            <p className="mt-1 text-sm text-neutral-600">{a.desc}</p>
            {a.diagram && (
              <div className="mt-3 h-[312px]">
                <Mermaid chart={a.diagram} zoomable className="w-full h-full" initialScale={0.9} />
              </div>
            )}
            <ul className="mt-3 text-sm text-neutral-700 list-disc pl-5 space-y-1">
              <li>Metadata-driven architecture with lineage and explainability</li>
              <li>Role-based access (RBAC/ABAC) and policy-as-code</li>
              <li>Curated datasets delivered via REST/GraphQL & webhooks</li>
              <li>Scales from neighborhood pilots to citywide deployment</li>
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}


