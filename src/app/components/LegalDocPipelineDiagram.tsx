"use client";

import Link from "next/link";

// Animated, clickable 6-step pipeline diagram for the Architecture page.
// Based on the provided HTML mock, adapted to React + Tailwind.
// Each step links to an existing subsystem slug.

type StyleWithVar = React.CSSProperties & { [key: string]: string | number | undefined };

export default function LegalDocPipelineDiagram() {
  const steps: { n: number; title: string; desc: string; href: string }[] = [
    { n: 1, title: "Ingestion", desc: "Multi-format upload, OCR, metadata", href: "/subsystems/ingestion-ocr" },
    { n: 2, title: "Classification", desc: "Type detection, entities, dates", href: "/subsystems/classification-metadata" },
    { n: 3, title: "Chunking", desc: "Segmentation, embeddings, index", href: "/subsystems/embeddings-vector-store" },
    { n: 4, title: "RAG Query", desc: "Context retrieval, prompts, LLM", href: "/subsystems/rag" },
    { n: 5, title: "Extraction", desc: "Deadlines, confidence, citations", href: "/subsystems/deadline-extraction" },
    { n: 6, title: "Review", desc: "Human verify, approve, export", href: "/subsystems/trust-hitl" },
  ];

  const inputs = [
    "Court Orders",
    "Discovery Motions",
    "Scheduling Orders",
    "Medical Records",
    "Email Communications",
  ];

  const outputs = [
    "Deadline Calendar",
    "Actionable Tasks",
    "Risk Alerts",
    "Compliance Reports",
  ];

  return (
    <section className="relative isolate">
      {/* Background gradient ribbon */}
      <div className="absolute inset-x-0 -top-10 -z-10 h-64 bg-gradient-to-r from-indigo-400 to-fuchsia-500 opacity-90 blur-0 rounded-b-[28px]" />

      <div className="rounded-2xl bg-white/95 shadow-xl ring-1 ring-black/5 backdrop-blur px-5 md:px-8 py-8">
        <header className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white drop-shadow-sm select-none"><span className="bg-gradient-to-r from-indigo-500 to-fuchsia-500 bg-clip-text text-transparent">LegalDoc AI Product Architecture</span></h2>
          <p className="mt-2 text-sm md:text-base text-neutral-600">Real-time document processing pipeline for U.S. Personal Injury practices</p>
        </header>

        <div className="flex flex-col lg:flex-row items-stretch gap-5">
          {/* Inputs (left wing) */}
          <div className="flex lg:w-56 flex-col gap-3 order-1">
            {inputs.map((t, i) => (
              <div
                key={t}
                className="select-none animate-[float_3s_ease-in-out_infinite] [animation-delay:var(--d)] rounded-md px-3 py-2 text-white text-center font-semibold shadow-md"
                style={{
                  background: "linear-gradient(135deg,#ff9a56,#ff6b9d)",
                  // staggered delay per item
                  ["--d"]: `${i * 0.35}s`,
                } as StyleWithVar}
              >
                {t}
              </div>
            ))}
          </div>

          {/* Core pipeline */}
          <div className="relative flex-1 order-2">
            <div className="mx-2 lg:mx-8 flex flex-wrap lg:flex-nowrap items-center justify-center gap-3 lg:gap-5">
              {steps.map((s, idx) => (
                <Link
                  key={s.n}
                  href={s.href}
                  className="group relative w-[150px] sm:w-[160px] lg:w-[165px] rounded-xl border-2 border-indigo-500 bg-white p-4 text-center shadow hover:-translate-y-1 transition-all duration-200"
                >
                  {/* arrow to next */}
                  {idx < steps.length - 1 && (
                    <span className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 text-2xl text-indigo-500 animate-pulse">→</span>
                  )}
                  <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white font-semibold">
                    {s.n}
                  </div>
                  <div className="font-semibold text-neutral-900">{s.title}</div>
                  <div className="mt-1 text-xs text-neutral-600 leading-snug">{s.desc}</div>
                  <div className="mt-2 text-xs text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">Explore →</div>
                </Link>
              ))}
            </div>
          </div>

          {/* Outputs (right wing) */}
          <div className="flex lg:w-56 flex-col gap-3 order-3">
            {outputs.map((t, i) => (
              <div
                key={t}
                className="select-none animate-[float_3s_ease-in-out_infinite_reverse] [animation-delay:var(--d)] rounded-md px-3 py-2 text-white text-center font-semibold shadow-md"
                style={{
                  background: "linear-gradient(135deg,#43e97b,#38f9d7)",
                  ["--d"]: `${i * 0.35}s`,
                } as StyleWithVar}
              >
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* Keyframes - injected local to component */}
        <style jsx>{`
          @keyframes float { 0%,100%{ transform: translateY(0) } 50%{ transform: translateY(-6px) } }
        `}</style>
      </div>
    </section>
  );
}


