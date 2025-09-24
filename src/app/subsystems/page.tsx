import Link from "next/link";

const subsystems = [
  { slug: "individual-app-console", name: "Individual App/Console" },
  { slug: "app-chatbot", name: "Closed LLM Chatbot" },
  { slug: "data-integration", name: "Data Integration" },
  { slug: "smart-data-metadata", name: "Smarter Metadata" },
  { slug: "streaming", name: "Streaming & Sensors" },
  { slug: "apis", name: "APIs & Access" },
  { slug: "semantic-models", name: "Semantic Models" },
  { slug: "risk-scenarios", name: "Risk Scenarios" },
  { slug: "decision-support", name: "Decision Support" },
  { slug: "governance", name: "Governance & Security" },
  { slug: "climate-frameworks", name: "Climate Frameworks" },
  { slug: "impact-measurement", name: "Impact Measurement" },
];

export default function SubsystemsIndex() {
  return (
    <main className="px-6 md:px-10 lg:px-16 py-10">
      <h1 className="text-3xl md:text-4xl font-bold">Subsystems</h1>
      <p className="mt-4 text-neutral-700">Choose a subsystem to explore details.</p>
      <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subsystems.map((s) => (
          <li key={s.slug} className="group rounded-xl border border-neutral-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
            <Link href={`/subsystems/${s.slug}`} className="flex items-center justify-between">
              <span className="font-medium text-neutral-900 group-hover:text-purple-700 transition-colors">{s.name}</span>
              <span className="text-neutral-300 group-hover:text-purple-400 transition-colors">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

