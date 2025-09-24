"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

type Card = {
  title: string;
  description: string;
  imageSrc: string;
};

const AUTO_MS = 4000;

export default function PlatformCarousel() {
  const cards: Card[] = useMemo(() => (
    [
      { title: "Intelligence Layer", description: "Explainable AI and scenario simulation combine data and models to produce defensible recommendations with clear rationale.", imageSrc: "/comp/int-layer.png" },
      { title: "Data Integration", description: "A governed lakehouse + ETL unify sources, standardize data, and enrich everything with lineage and metadata.", imageSrc: "/comp/integration.png" },
      { title: "Climate Frameworks", description: "Built‑in climate models and resilience playbooks support adaptation planning and stress‑test strategies across time horizons.", imageSrc: "/comp/climate.png" },
      { title: "Community Feedback", description: "Citizen and stakeholder reports flow through moderation and credibility scoring to augment official data and fill blind spots.", imageSrc: "/comp/feedback.png" },
      { title: "Risk Management", description: "Scenario engines assess exposure and impact, rank options, and surface the next best actions with human‑in‑the‑loop review.", imageSrc: "/comp/risk.png" },
      { title: "IoT & Sensors", description: "High‑volume stream ingest aggregates readings, detects thresholds, triggers alerts, and lands time‑series to the lake.", imageSrc: "/comp/senor.png" },
      { title: "Regulatory Compliance", description: "Role‑based access, data classifications, audit trails, and policy‑as‑code keep usage compliant and auditable.", imageSrc: "/comp/compliance.png" },
      { title: "Impact Measurement", description: "Track outcomes against goals, quantify ROI, and publish accountability dashboards with traceable data sources.", imageSrc: "/comp/impact.png" },
    ]
  ), []);

  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartX = useRef<number | null>(null);

  const go = (next: number) => {
    setIndex((prev) => {
      const len = cards.length;
      return ((prev + next) % len + len) % len;
    });
  };

  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => go(1), AUTO_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [cards.length]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    if (timerRef.current) clearInterval(timerRef.current);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) {
      go(dx < 0 ? 1 : -1);
      touchStartX.current = null;
    }
  };
  const onTouchEnd = () => {
    timerRef.current = setInterval(() => go(1), AUTO_MS);
  };

  return (
    <div className="w-full" ref={containerRef}>
      <div
        className="relative overflow-hidden rounded-2xl border border-neutral-200 shadow-sm bg-white"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {cards.map((card, i) => (
            <div key={i} className="min-w-full grid grid-rows-[1fr_auto]">
              <div className="relative w-full" style={{ height: 320 }}>
                <img
                  src={card.imageSrc}
                  alt={card.title}
                  className="absolute inset-0 h-full w-full object-contain"
                />
              </div>
              <div className="p-4 md:p-5">
                <h3 className="text-base md:text-lg font-semibold text-[var(--foreground)]">{card.title}</h3>
                <p className="text-sm md:text-base text-neutral-600">{card.description}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          aria-label="Previous"
          className="absolute left-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/90 border border-neutral-200 shadow hover:bg-white"
          onClick={() => go(-1)}
        >
          ‹
        </button>
        <button
          aria-label="Next"
          className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/90 border border-neutral-200 shadow hover:bg-white"
          onClick={() => go(1)}
        >
          ›
        </button>

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {cards.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-[var(--brand-purple)]" : "w-2.5 bg-neutral-300"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}


