import fs from "node:fs/promises";
import path from "node:path";

export type TocItem = {
  id: string;
  title: string;
  pageStart: number;
  pageEnd: number;
};

export type ActionableItem = {
  type: "deadline" | "obligation" | "task";
  description: string;
  date?: string;
  citation: { page: number; excerpt: string };
};

export async function extractPdfText(pdfPath: string): Promise<string> {
  const data = await fs.readFile(pdfPath);
  type Pdf2JsonTextRun = { T?: string };
  type Pdf2JsonText = { R?: Pdf2JsonTextRun[] };
  type Pdf2JsonPage = { Texts?: Pdf2JsonText[] };
  type Pdf2JsonData = { Pages?: Pdf2JsonPage[] };
  type Pdf2JsonParser = {
    on: (
      evt: "pdfParser_dataError" | "pdfParser_dataReady",
      cb: (arg: unknown) => void
    ) => void;
    parseBuffer: (buf: Buffer | Uint8Array) => void;
  };
  const { default: PDFParser } = (await import("pdf2json")) as unknown as {
    default: new () => Pdf2JsonParser;
  };
  return await new Promise<string>((resolve, reject) => {
    try {
      const parser: Pdf2JsonParser = new PDFParser();
      parser.on("pdfParser_dataError", (err: unknown) => {
        const message = typeof err === "object" && err && "parserError" in err ? (err as { parserError?: unknown }).parserError : err;
        reject(message);
      });
      parser.on("pdfParser_dataReady", (pdfData: unknown) => {
        try {
          const pages: string[] = [];
          const typed = pdfData as Pdf2JsonData;
          const rawPages = Array.isArray(typed?.Pages) ? typed.Pages : [];
          for (let i = 0; i < rawPages.length; i++) {
            const page = rawPages[i];
            const texts = Array.isArray(page?.Texts) ? page.Texts : [];
            const lines: string[] = [];
            for (const t of texts) {
              const runs = Array.isArray(t?.R) ? t.R : [];
              const combined = runs
                .map((r) => (r?.T ? decodeURIComponent(r.T) : ""))
                .filter(Boolean)
                .join("");
              if (combined) lines.push(combined);
            }
            const pageText = lines.join("\n");
            pages.push(`Page ${i + 1}\n${pageText}`);
          }
          resolve(pages.join("\n\n"));
        } catch (e) {
          reject(e);
        }
      });
      parser.parseBuffer(data);
    } catch (e) {
      reject(e);
    }
  });
}

export async function generatePromptToc(text: string): Promise<TocItem[]> {
  // Simple heuristic ToC: split by headings-like lines and pages markers.
  const lines = text.split(/\r?\n/);
  const items: TocItem[] = [];
  let currentPage = 1;
  let idx = 0;
  for (const line of lines) {
    if (/^\s*Page\s+\d+\s*$/i.test(line)) {
      const m = line.match(/(\d+)/);
      if (m) currentPage = parseInt(m[1]!, 10);
    }
    if (/^(SECTION|ARTICLE|RULE|ORDER|DEADLINE|SCHEDULE|DISCOVERY)\b/i.test(line)) {
      items.push({
        id: `${currentPage}-${idx++}`,
        title: line.trim().slice(0, 200),
        pageStart: currentPage,
        pageEnd: currentPage,
      });
    }
  }
  // Fallback if empty: create a single item
  if (items.length === 0) {
    items.push({ id: `1-0`, title: "Document", pageStart: 1, pageEnd: 999 });
  }
  return items;
}

export function selectRelevantHeadings(toc: TocItem[], query: string, k = 3): TocItem[] {
  const scored = toc.map((t) => ({
    item: t,
    score: scoreOverlap(t.title.toLowerCase(), query.toLowerCase()),
  }));
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.max(1, Math.min(k, scored.length)))
    .map((s) => s.item);
}

function scoreOverlap(a: string, b: string): number {
  const aw = new Set(a.split(/[^a-z0-9]+/i).filter(Boolean));
  const bw = new Set(b.split(/[^a-z0-9]+/i).filter(Boolean));
  let overlap = 0;
  for (const w of aw) if (bw.has(w)) overlap++;
  return overlap + (a.includes(b) ? 2 : 0);
}

export function findActionables(text: string): ActionableItem[] {
  const results: ActionableItem[] = [];
  const lines = text.split(/\r?\n/);
  let page = 1;
  for (const line of lines) {
    const pageMatch = line.match(/^\s*Page\s+(\d+)\s*$/i);
    if (pageMatch) {
      page = parseInt(pageMatch[1]!, 10);
      continue;
    }
    const deadline = line.match(/(no later than|by|within)\s+([\w\s,\/-]+\d{4})/i);
    if (deadline) {
      results.push({
        type: "deadline",
        description: line.trim().slice(0, 280),
        date: deadline[2].trim(),
        citation: { page, excerpt: line.trim().slice(0, 180) },
      });
      continue;
    }
    if (/\b(shall|must|required to|is ordered to)\b/i.test(line)) {
      results.push({
        type: "obligation",
        description: line.trim().slice(0, 280),
        citation: { page, excerpt: line.trim().slice(0, 180) },
      });
    }
  }
  return dedupeActionables(results);
}

function dedupeActionables(items: ActionableItem[]): ActionableItem[] {
  const seen = new Set<string>();
  const out: ActionableItem[] = [];
  for (const it of items) {
    const key = `${it.type}:${it.description}:${it.date ?? ""}`;
    if (!seen.has(key)) {
      seen.add(key);
      out.push(it);
    }
  }
  return out;
}

export async function loadSampleDocText(docKey: "scheduling" | "discovery"): Promise<string> {
  const base = path.join(process.cwd(), "public", "sample-docs");
  const fileMap: Record<typeof docKey, string> = {
    scheduling: path.join(base, "Sample Scheduling Order.pdf"),
    discovery: path.join(base, "sample-discovery.pdf"),
  } as const;
  return extractPdfText(fileMap[docKey]);
}

export async function loadProvidedTOC(docKey: "scheduling" | "discovery"): Promise<TocItem[]> {
  const base = path.join(process.cwd(), "public", "data");
  const file = docKey === "scheduling" ? "scheduling-toc.json" : "discovery-toc.json";
  const abs = path.join(base, file);
  const content = await fs.readFile(abs, "utf-8").catch(() => "");
  if (!content.trim()) return [];
  const raw = JSON.parse(content) as Array<{ heading: string; pages: number[]; subsections?: { heading: string; pages: number[] }[] }>;
  const items: TocItem[] = [];
  let idx = 0;
  for (const entry of raw) {
    const pages = Array.isArray(entry.pages) && entry.pages.length > 0 ? entry.pages : [1];
    items.push({ id: `toc-${idx++}`, title: entry.heading, pageStart: pages[0], pageEnd: pages[pages.length - 1] });
    if (entry.subsections) {
      for (const sub of entry.subsections) {
        const sp = Array.isArray(sub.pages) && sub.pages.length > 0 ? sub.pages : pages;
        items.push({ id: `toc-${idx++}`, title: sub.heading, pageStart: sp[0], pageEnd: sp[sp.length - 1] });
      }
    }
  }
  return items;
}

export function splitIntoPages(text: string): string[] {
  // Try common separators first (form feed), else split on 'Page N' markers, else return single chunk
  if (text.includes("\f")) {
    return text.split("\f").map((s) => s.trim());
  }
  const byMarker = text.split(/\n\s*Page\s+\d+\s*\n/i);
  if (byMarker.length > 1) return byMarker.map((s) => s.trim()).filter(Boolean);
  return [text];
}

export function gatherPagesContext(pages: string[], start: number, end: number): string {
  const pageStartIdx = Math.max(0, start - 1);
  const pageEndIdx = Math.min(pages.length - 1, end - 1);
  return pages.slice(pageStartIdx, pageEndIdx + 1).join("\n\n");
}


