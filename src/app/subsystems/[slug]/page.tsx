import Link from "next/link";
import DataIntegration from "../../components/DataIntegration";
import SmartDataMetadata from "../../components/SmartDataMetadata";
import IndividualAppConsole from "../../components/IndividualAppConsole";
import ClosedLLMChatbot from "../../components/ClosedLLMChatbot";

const titles: Record<string, string> = {
  "data-integration": "Data Integration",
  "smart-data-metadata": "Smarter Metadata",
  streaming: "Streaming & Sensors",
  apis: "APIs & Access",
  "semantic-models": "Semantic Models",
  "risk-scenarios": "Risk Scenarios",
  "decision-support": "Decision Support",
  governance: "Governance & Security",
  "climate-frameworks": "Climate Frameworks",
  "impact-measurement": "Impact Measurement",
  "individual-app-console": "Individual App/Console",
  "app-chatbot": "Closed LLM Chatbot",
};

type Props = { params: { slug: string } };

export default function SubsystemPage({ params }: Props) {
  const title = titles[params.slug] ?? "Subsystem";
  return (
    <main className="px-6 md:px-10 lg:px-16 py-6">
      <Link href="/overview" className="text-sm text-neutral-600 hover:underline">← Back to Overview</Link>
      <h1 className="mt-2 text-3xl md:text-4xl font-bold">{title}</h1>
      {params.slug === "data-integration" && <DataIntegration />}
      {params.slug === "smart-data-metadata" && <SmartDataMetadata />}
      {params.slug === "individual-app-console" && <IndividualAppConsole />}
      {params.slug === "app-chatbot" && <ClosedLLMChatbot />}
      {/* No placeholder text */}
    </main>
  );
}


