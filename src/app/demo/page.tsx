"use client";

import { useState } from "react";
import { CopilotChat } from "@copilotkit/react-ui";

type DocKey = "scheduling" | "discovery";

async function fetchJSON(url: string, opts?: RequestInit) {
  const res = await fetch(url, { ...opts, headers: { "Content-Type": "application/json" } });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

function DocPanel({ doc }: { doc: DocKey }) {
  const [actionables, setActionables] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);

  const onFindActionables = async () => {
    setLoading(true);
    try {
      const data = await fetchJSON(`/api/prompt-rag/${doc}/actionables`);
      setActionables(data.actionables || []);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border rounded-lg p-4 bg-white/60">
      <h2 className="text-xl font-semibold mb-2">{doc === "scheduling" ? "Scheduling Order" : "Discovery"}</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="min-h-[420px]">
          <CopilotChat
            className="h-[420px]"
            instructions={`You are a legal assistant for the ${doc} document. Use the app's /api/prompt-rag/${doc}/chat endpoint for questions about the document.`}
            labels={{ title: "Chat", initial: "Ask a question about this document" }}
          />
        </div>
        <div>
          <button
            onClick={onFindActionables}
            className="px-3 py-2 rounded bg-black text-white hover:bg-neutral-800"
            disabled={loading}
          >
            {loading ? "Finding…" : "Find actionable items"}
          </button>
          <ul className="mt-4 space-y-2">
            {(actionables || []).map((a, i) => (
              <li key={i} className="text-sm p-2 rounded bg-neutral-50 border">
                <span className="font-medium uppercase mr-2 text-neutral-700">{a.type}</span>
                {a.description}
                {a.date ? <span className="ml-2 text-neutral-500">({a.date})</span> : null}
                {a.citation ? <span className="ml-2 text-neutral-500">p. {a.citation.page}</span> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function DemoPage() {
  return (
    <main className="px-6 md:px-10 lg:px-16 py-10 space-y-8">
      <h1 className="text-3xl md:text-4xl font-bold">Prompt‑RAG Mini POC</h1>
      <p className="text-neutral-700 max-w-prose">
        Chat with each doc and extract actionable deadlines/obligations using Prompt‑RAG (no vectors).
      </p>
      <DocPanel doc="scheduling" />
      <DocPanel doc="discovery" />
    </main>
  );
}
