"use client";

import { useState } from "react";
import DocChat from "@/app/components/DocChat";

type DocKey = "scheduling" | "discovery";

type Actionable = {
  type: "deadline" | "obligation" | "task";
  description: string;
  date?: string;
  citation?: { page: number; excerpt?: string };
};

type ActionableWithCitation = Actionable & {
  citation?: { page: number; excerpt?: string; url?: string; doc?: string };
};

type CitationInfo = {
  url: string;
  page: number;
  doc: string;
};

async function fetchJSON<T>(url: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(url, { ...opts, headers: { "Content-Type": "application/json" } });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

function DocPanel({ doc }: { doc: DocKey }) {
  const [actionables, setActionables] = useState<ActionableWithCitation[] | null>(null);
  const [actionableCitations, setActionableCitations] = useState<CitationInfo[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [llmContent, setLlmContent] = useState<string | null>(null);

  const onFindActionables = async () => {
    setLoading(true);
    try {
      const data = await fetchJSON<{ actionables: ActionableWithCitation[]; actionablesWithCitations?: Array<ActionableWithCitation & { citation?: CitationInfo }> ; llmContent?: string }>(`/api/prompt-rag/${doc}/actionables?debug=1&mock=1`);
      setActionables(data.actionables || []);
      setActionableCitations((data.actionablesWithCitations || []).map((x) => x.citation!).filter(Boolean) as CitationInfo[]);
      setLlmContent(data.llmContent ?? null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border rounded-lg p-4 bg-white/60">
      <h2 className="text-xl font-semibold mb-2">{doc === "scheduling" ? "Scheduling Order" : "Discovery"}</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="min-h-[420px]">
          <DocChat doc={doc} />
        </div>
        <div>
          <button
            onClick={onFindActionables}
            className="px-3 py-2 rounded bg-black text-white hover:bg-neutral-800"
            disabled={loading}
          >
            {loading ? "Finding…" : "Find actionable items"}
          </button>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {(actionables || []).map((a, i) => (
              <li key={i} className="p-3 rounded-xl bg-white shadow border flex flex-col gap-1">
                <div className="text-xs uppercase tracking-wide text-neutral-500">{a.type}</div>
                <div className="text-sm text-neutral-900">{a.description}</div>
                <div className="text-xs text-neutral-500 flex items-center gap-2">
                  {a.date && <span>Due: {a.date}</span>}
                  {a.citation && a.citation.url && (
                    <a className="text-indigo-600 underline" href={a.citation.url} target="_blank" rel="noreferrer">
                      View PDF p. {a.citation.page}
                    </a>
                  )}
                </div>
              </li>
            ))}
            {(!actionables || actionables.length === 0) && (
              <li className="text-sm text-neutral-500">No actionables found.</li>
            )}
          </ul>
          {llmContent && (!actionables || actionables.length === 0) && (
            <details className="mt-3 text-xs">
              <summary className="cursor-pointer text-neutral-600">Show model raw response</summary>
              <pre className="whitespace-pre-wrap bg-neutral-50 border p-2 rounded mt-2 max-h-64 overflow-auto">{llmContent}</pre>
            </details>
          )}
          {actionableCitations && actionableCitations.length > 0 && (
            <div className="mt-3 text-sm">
              View in PDF: {actionableCitations.slice(0, 3).map((c, i) => (
                <a key={i} className="text-indigo-600 underline mr-3" href={c.url} target="_blank" rel="noreferrer">p. {c.page}</a>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="mt-4">
        <iframe
          title="PDF Viewer"
          src={`${process.env.NEXT_PUBLIC_PDF_BASE_URL || ''}${doc === 'scheduling' ? '/sample-docs/Sample Scheduling Order.pdf' : '/sample-docs/sample-discovery.pdf'}#page=1&view=FitH`}
          className="w-full h-[420px] border rounded"
        />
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
