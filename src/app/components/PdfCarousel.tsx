"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export type PdfCarouselItem = {
  title: string;
  docType: string;
  filePath: string; // public path to PDF, e.g., /sample-docs/foo.pdf
  explanation: string;
  frequencyImportance: string;
  aiChallenges: string[];
};

const AUTO_MS = 8000;

export default function PdfCarousel({ items }: { items: PdfCarouselItem[] }) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const safeItems = useMemo(() => items ?? [], [items]);

  const go = (delta: number) => {
    setIndex((prev) => {
      const n = safeItems.length;
      if (n === 0) return 0;
      return ((prev + delta) % n + n) % n;
    });
  };

  useEffect(() => {
    if (!safeItems.length) return;
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => go(1), AUTO_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [safeItems.length]);

  if (!safeItems.length) return null;
  const active = safeItems[index];

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative min-h-[360px] bg-neutral-50">
          {/* PDF preview */}
          <object
            data={active.filePath}
            type="application/pdf"
            className="w-full h-full min-h-[360px]"
          >
            <iframe src={active.filePath} className="w-full h-full min-h-[360px]" />
          </object>
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
            <button
              aria-label="Previous"
              onClick={() => go(-1)}
              className="px-3 py-1.5 rounded-full bg-white/90 border border-neutral-200 shadow text-sm"
            >
              ‹ Prev
            </button>
            <div className="flex items-center gap-1.5">
              {safeItems.map((_, i) => (
                <span key={i} className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-[var(--brand-purple,#6d28d9)]" : "w-2.5 bg-neutral-300"}`} />
              ))}
            </div>
            <button
              aria-label="Next"
              onClick={() => go(1)}
              className="px-3 py-1.5 rounded-full bg-white/90 border border-neutral-200 shadow text-sm"
            >
              Next ›
            </button>
          </div>
        </div>
        <div className="p-5 md:p-6">
          <div className="text-xs uppercase tracking-wide text-neutral-500">{active.docType}</div>
          <h3 className="text-lg md:text-xl font-semibold text-[var(--foreground)] mt-1">{active.title}</h3>
          <p className="mt-3 text-neutral-700 text-sm md:text-base">{active.explanation}</p>
          <div className="mt-4">
            <h4 className="text-sm font-semibold text-neutral-800">Frequency & Importance</h4>
            <p className="mt-1 text-sm text-neutral-700">{active.frequencyImportance}</p>
          </div>
          <div className="mt-4">
            <h4 className="text-sm font-semibold text-neutral-800">AI Challenges</h4>
            <ul className="mt-1 list-disc pl-5 text-sm text-neutral-700 space-y-1">
              {active.aiChallenges.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
          <div className="mt-4 flex gap-2">
            <a href={active.filePath} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-full border border-neutral-300 text-sm">Open PDF</a>
          </div>
        </div>
      </div>
    </section>
  );
}
