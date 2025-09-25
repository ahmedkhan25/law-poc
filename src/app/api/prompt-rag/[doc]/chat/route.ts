import { NextRequest } from "next/server";
import OpenAI from "openai";
import { loadSampleDocText, loadProvidedTOC, splitIntoPages, gatherPagesContext, selectRelevantHeadings } from "@/app/lib/promptRag";

export const dynamic = "force-dynamic";

const system = `You are a legal assistant. Use only the provided Reference sections from the document to answer.
If the answer is not in the reference, reply: "I couldn't find the right answer this time." Be concise and cite pages.`;

export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ doc: string }> }
) {
  const body = await req.json();
  const url = new URL(req.url);
  const debugRequested = url.searchParams.get("debug") === "1" || process.env.DEBUG_PROMPT === "1";
  const question: string = String(body?.question ?? "").trim();
  if (!question) return new Response("Missing question", { status: 400 });

  const { doc } = await ctx.params;
  const docKey = doc === "scheduling" ? "scheduling" : "discovery";
  const baseUrl = process.env.NEXT_PUBLIC_PDF_BASE_URL ?? "";
  const docMeta = docKey === "scheduling"
    ? { title: "Sample Scheduling Order", file: "/sample-docs/Sample Scheduling Order.pdf" }
    : { title: "Sample Discovery Interrogatories", file: "/sample-docs/sample-discovery.pdf" };
  const [text, toc] = await Promise.all([
    loadSampleDocText(docKey),
    loadProvidedTOC(docKey),
  ]);
  const pages = splitIntoPages(text);
  const maxSections = Number(process.env.PROMPT_MAX_SECTIONS ?? "6");
  const sectionSlice = Number(process.env.PROMPT_SECTION_SLICE ?? "4000");
  const maxDocChars = Number(process.env.PROMPT_MAX_DOC_CHARS ?? "30000");
  const fullDoc = pages.join("\n\n");
  const useFullDoc = fullDoc.length <= maxDocChars;
  const selected = useFullDoc ? [] : selectRelevantHeadings(toc, question, maxSections);
  const refs = useFullDoc ? [
    { title: "Document Full Text", pageStart: 1, pageEnd: pages.length, text: fullDoc.slice(0, sectionSlice * maxSections) },
  ] : selected.map((s) => {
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
  console.log("[Prompt-RAG chat]", { docKey, question, selected: sectionStats, totalContextChars });

  const prompt = `Reference sections (each with title and pages):\n\n${refs
    .map((r) => `Title: ${r.title}\nPages: ${r.pageStart}-${r.pageEnd}\nText:\n${truncate(r.text, sectionSlice)}`)
    .join("\n\n---\n\n")}\n\nQuestion: ${question}\n\nAnswer with citations like (p. N).`;

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const model = process.env.OPENAI_MODEL ?? "gpt-5";
  console.log("[Prompt-RAG chat prompt]", {
    docKey,
    maxSections,
    sectionSlice,
    promptLength: prompt.length,
    promptHead: prompt.slice(0, 400),
  });

  const completion = await openai.chat.completions.create({
    model,
    messages: [
      { role: "system", content: system },
      { role: "user", content: prompt },
    ],
  });
  const answer = completion.choices?.[0]?.message?.content ?? "";
  const citations = refs.map((r) => ({
    doc: docMeta.title,
    heading: r.title,
    page: r.pageStart,
    url: `${baseUrl}${docMeta.file}#page=${r.pageStart}`,
  }));
  console.log("[Prompt-RAG chat result]", { model, answerLen: answer.length, citations });

  const debugSections = refs.map(r => ({
    title: r.title,
    pages: `${r.pageStart}-${r.pageEnd}`,
    length: r.text.length,
    snippet: r.text.slice(0, 600),
  }));

  return Response.json({
    answer,
    citations,
    selected,
    ...(debugRequested
      ? {
          debug: {
            promptLength: prompt.length,
            promptSnippet: prompt.slice(0, 600),
            sections: sectionStats,
            sectionsDetailed: debugSections,
          },
        }
      : {}),
  });
}

function truncate(s: string, max: number): string {
  return s.length > max ? s.slice(0, max) + "\n..." : s;
}


