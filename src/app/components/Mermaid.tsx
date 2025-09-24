'use client';

import { useEffect, useId, useRef, useState } from 'react';
import mermaid from 'mermaid';

type MermaidProps = {
  chart: string;
  className?: string;
  config?: unknown;
  zoomable?: boolean;
  initialScale?: number;
};

export default function Mermaid({ chart, className, config, zoomable = false, initialScale = 0.9 }: MermaidProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [svg, setSvg] = useState<string>('');
  const renderId = useId().replace(/:/g, '');
  const [scale, setScale] = useState<number>(initialScale);

  useEffect(() => {
    const userConfig = (config ?? {}) as Record<string, unknown>;
    mermaid.initialize({ startOnLoad: false, securityLevel: 'loose', theme: 'base', ...userConfig });
  }, [config]);

  useEffect(() => {
    let isCancelled = false;
    setError(null);
    (async () => {
      try {
        const { svg } = await mermaid.render(`mmd-${renderId}`, chart);
        if (!isCancelled) {
          setSvg(svg);
        }
      } catch (e: unknown) {
        if (!isCancelled) {
          const msg = e instanceof Error ? e.message : 'Failed to render diagram';
          setError(msg);
        }
      }
    })();
    return () => {
      isCancelled = true;
    };
  }, [chart, renderId]);

  const zoom = (delta: number) => {
    setScale((s) => {
      const next = Math.max(0.5, Math.min(2.5, parseFloat((s + delta).toFixed(2))));
      return next;
    });
  };

  const onWheel: React.WheelEventHandler<HTMLDivElement> = (e) => {
    if (!zoomable) return;
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      zoom(-e.deltaY * 0.0015);
    }
  };

  return (
    <div className={`${className ?? ''} h-full`} ref={containerRef} onWheel={onWheel}>
      {error ? (
        <pre className="text-red-600 text-sm whitespace-pre-wrap">{error}</pre>
      ) : (
        <div className="rounded-lg h-full flex flex-col">
          <div className="overflow-auto rounded-lg border border-neutral-200 bg-white flex-1">
            <div
              style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}
              className="min-w-max"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          </div>
          {zoomable && (
            <div className="mt-2 flex items-center justify-end gap-1">
              <button
                type="button"
                aria-label="Zoom out"
                className="h-8 w-8 rounded-md bg-white border border-neutral-200 shadow text-sm"
                onClick={() => zoom(-0.15)}
              >
                −
              </button>
              <button
                type="button"
                aria-label="Zoom reset"
                className="h-8 w-8 rounded-md bg-white border border-neutral-200 shadow text-sm"
                onClick={() => setScale(initialScale)}
              >
                ⟳
              </button>
              <button
                type="button"
                aria-label="Zoom in"
                className="h-8 w-8 rounded-md bg-white border border-neutral-200 shadow text-sm"
                onClick={() => zoom(0.15)}
              >
                +
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}


