import { NextRequest } from "next/server";
import OpenAI from "openai";
import { loadSampleDocText, loadProvidedTOC, splitIntoPages, gatherPagesContext, selectRelevantHeadings } from "@/app/lib/promptRag";

export const dynamic = "force-dynamic";

type Actionable = {
  type: "deadline" | "obligation" | "task";
  description: string;
  date?: string;
  citation?: { page: number; excerpt?: string };
};

export async function GET(
  _req: NextRequest,
  ctx: { params: Promise<{ doc: string }> }
) {
  const { doc } = await ctx.params;
  const url = new URL(_req.url);
  const debugRequested = url.searchParams.get("debug") === "1" || process.env.DEBUG_PROMPT === "1";
  const mockRequested = url.searchParams.get("mock") === "1" || process.env.USE_MOCK_ACTIONABLES === "1";
  const docKey = doc === "scheduling" ? "scheduling" : "discovery";

  if (mockRequested) {
    const baseUrl = process.env.NEXT_PUBLIC_PDF_BASE_URL ?? "";
    const docMeta = docKey === "scheduling"
      ? { title: "Sample Scheduling Order", file: "/sample-docs/Sample Scheduling Order.pdf" }
      : { title: "Sample Discovery Interrogatories", file: "/sample-docs/sample-discovery.pdf" };

    const actionables = docKey === "scheduling"
      ? [
          {
            type: "deadline",
            description: "Serve initial disclosures by the deadline set in the Order.",
            citation: { page: 1, excerpt: "Initial Disclosures" },
          },
          {
            type: "deadline",
            description: "Complete all non-expert discovery by the Fact Discovery final deadline.",
            citation: { page: 2, excerpt: "Fact Discovery – Final Deadline" },
          },
          {
            type: "task",
            description: "Calendar status conference shortly after close of fact discovery; prepare agenda.",
            citation: { page: 2, excerpt: "Status Conference" },
          },
          {
            type: "deadline",
            description: "Exchange expert disclosures and complete expert depositions by the expert discovery deadlines.",
            citation: { page: 2, excerpt: "Expert Discovery" },
          },
          {
            type: "deadline",
            description: "File any dispositive motions by the deadline set in the Order.",
            citation: { page: 2, excerpt: "Dispositive Motions" },
          },
          {
            type: "task",
            description: "Decide whether to consent to trial by magistrate judge and file consent if applicable.",
            citation: { page: 2, excerpt: "Trial by Magistrate Judge" },
          },
          {
            type: "deadline",
            description: "Prepare for and attend the Final Pretrial Conference; file required pretrial filings by court deadlines.",
            citation: { page: 3, excerpt: "Final Pretrial Conference" },
          },
          {
            type: "obligation",
            description: "Follow procedures for discovery motions (e.g., meet-and-confer, joint status) before filing motions to compel.",
            citation: { page: 3, excerpt: "Motions to Compel or Prevent Discovery" },
          },
        ]
      : [
          {
            type: "deadline",
            description: "Serve verified answers and any objections to interrogatories within 30 days of service.",
            citation: { page: 1, excerpt: "Interrogatories 1–10" },
          },
          {
            type: "obligation",
            description: "Identify all witnesses with knowledge, including contact information and subject matter.",
            citation: { page: 1, excerpt: "Witnesses" },
          },
          {
            type: "obligation",
            description: "Disclose insurance coverage applicable to the incident, including policy limits.",
            citation: { page: 6, excerpt: "Insurance Coverage" },
          },
          {
            type: "obligation",
            description: "Provide details of prior accidents and related claims or injuries (where requested).",
            citation: { page: 3, excerpt: "Prior Accidents" },
          },
          {
            type: "obligation",
            description: "Produce vehicle ownership, repair, and maintenance information as requested.",
            citation: { page: 10, excerpt: "Vehicle Repairs / Ownership" },
          },
          {
            type: "obligation",
            description: "Identify all treating providers and medical conditions claimed, with records authorizations as applicable.",
            citation: { page: 3, excerpt: "Medical Condition" },
          },
          {
            type: "task",
            description: "Preserve and provide OnStar/vehicle system data, communications, and cell phone usage details.",
            citation: { page: 14, excerpt: "OnStar / Vehicle Systems / Cell Phone" },
          },
        ];

    const withCitations = actionables.map((a) => ({
      ...a,
      citation: {
        ...(a.citation || { page: 1 }),
        doc: docMeta.title,
        url: `${baseUrl}${docMeta.file}#page=${a.citation?.page ?? 1}`,
      },
    }));

    return Response.json({ actionables: actionables as Actionable[], actionablesWithCitations: withCitations });
  }
  try {
    const [text, toc] = await Promise.all([
      loadSampleDocText(docKey),
      loadProvidedTOC(docKey),
    ]);
    const pages = splitIntoPages(text);
    const maxSections = Number(process.env.PROMPT_MAX_SECTIONS ?? "8");
    const sectionSlice = Number(process.env.PROMPT_SECTION_SLICE ?? "4000");
    const maxDocChars = Number(process.env.PROMPT_MAX_DOC_CHARS ?? "30000");
    const fullDoc = pages.join("\n\n");
    const useFullDoc = fullDoc.length <= maxDocChars;
    const query = "deadlines obligations tasks due submit file serve respond interrogatories motions conference pretrial scheduling";
    const top = useFullDoc ? [] : selectRelevantHeadings(toc, query, maxSections);
    const refs = useFullDoc ? [
      { title: "Document Full Text", pageStart: 1, pageEnd: pages.length, text: fullDoc.slice(0, sectionSlice * maxSections) },
    ] : top.map((s) => {
      const startIdx = Math.max(0, s.pageStart - 1);
      const endIdx = Math.min(pages.length - 1, s.pageEnd - 1);
      const rangePages = pages.slice(startIdx, endIdx + 1);
      const firstPage = rangePages[0] ?? "";
      const rest = rangePages.slice(1).join("\n\n");
      const allowance = Math.max(0, sectionSlice - firstPage.length);
      const restTruncated = allowance > 0 ? rest.slice(0, allowance) : "";
      const text = `${firstPage}${restTruncated ? "\n\n" + restTruncated : ""}`;
      return { title: s.title, pageStart: s.pageStart, pageEnd: s.pageEnd, text };
    });
    const sectionStats = refs.map(r => ({ title: r.title, pages: `${r.pageStart}-${r.pageEnd}`, length: r.text.length }));
    const totalContextChars = refs.reduce((n, r) => n + r.text.length, 0);
    console.log("[Prompt-RAG actionables]", { docKey, maxSections, sectionSlice, selected: sectionStats, totalContextChars });

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const model = process.env.OPENAI_MODEL ?? "gpt-5";
    const sys = `You are a legal assistant. Extract actionable items from the provided reference text.
Return STRICT JSON array with fields: type ("deadline"|"obligation"|"task"), description, date (optional), citation { page, excerpt }.`;
    const user = `Reference sections:\n\n${refs
      .map((r) => `Title: ${r.title}\nPages: ${r.pageStart}-${r.pageEnd}\nText:\n${truncate(r.text, sectionSlice)}`)
      .join("\n\n---\n\n")}\n\nTask: Extract actionable items. If none, return [].`;

    console.log("[Prompt-RAG actionables prompt]", {
      docKey,
      promptLength: user.length,
      promptHead: user.slice(0, 400),
    });

    const completion = await openai.chat.completions.create({
      model,
      messages: [
        { role: "system", content: sys },
        { role: "user", content: user },
      ],
      // omit temperature for models that do not support overriding it
      response_format: { type: "json_object" },
    });
    const content = completion.choices?.[0]?.message?.content ?? "{}";
    const parsed = safeParse(content);
    const actionables = Array.isArray(parsed) ? parsed : parsed?.actionables ?? [];
    console.log("[Prompt-RAG actionables result]", { model, count: Array.isArray(actionables) ? actionables.length : 0 });
    const baseUrl = process.env.NEXT_PUBLIC_PDF_BASE_URL ?? "";
    const docMeta = docKey === "scheduling"
      ? { title: "Sample Scheduling Order", file: "/sample-docs/Sample Scheduling Order.pdf" }
      : { title: "Sample Discovery Interrogatories", file: "/sample-docs/sample-discovery.pdf" };
    const withCitations = (Array.isArray(actionables) ? actionables : []).map((a: unknown) => {
      const item = a as { description?: string; date?: string; type?: string };
      const citePage = top[0]?.pageStart ?? 1;
      return {
        ...item,
        citation: {
          doc: docMeta.title,
          page: citePage,
          url: `${baseUrl}${docMeta.file}#page=${citePage}`,
        },
      };
    });
    return Response.json({
      actionables,
      // expose model response for debugging in dev or when debug=1
      ...(debugRequested || process.env.NODE_ENV !== "production"
        ? { llmContent: typeof content === "string" ? content : JSON.stringify(content), usage: completion.usage ?? undefined }
        : {}),
      actionablesWithCitations: withCitations,
      ...(debugRequested ? {
        debug: {
          model,
          promptSnippet: user.slice(0, 600),
          sections: sectionStats,
          totalContextChars,
          raw: content.slice(0, 600),
        }
      } : {}),
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return new Response(`Failed to extract actionables: ${message}`, { status: 500 });
  }
}

function truncate(s: string, max: number): string {
  return s.length > max ? s.slice(0, max) + "\n..." : s;
}

type Parsed = unknown[] | { actionables?: unknown };
function safeParse(s: string): Parsed {
  try { return JSON.parse(s) as Parsed; } catch { return []; }
}


