import { NextRequest } from "next/server";
import OpenAI from "openai";
import { loadSampleDocText, loadProvidedTOC, splitIntoPages, gatherPagesContext, selectRelevantHeadings } from "@/app/lib/promptRag";

export const dynamic = "force-dynamic";

const system = `You are a legal assistant. Use only the provided Reference sections from the document to answer.
If the answer is not in the reference, reply: "I couldn't find the right answer this time." Be concise and cite pages.`;

export async function POST(
  req: NextRequest,
  ctx: { params: { doc: string } }
) {
  const body = await req.json();
  const question: string = String(body?.question ?? "").trim();
  if (!question) return new Response("Missing question", { status: 400 });

  const docKey = ctx.params.doc === "scheduling" ? "scheduling" : "discovery";
  const [text, toc] = await Promise.all([
    loadSampleDocText(docKey),
    loadProvidedTOC(docKey),
  ]);
  const pages = splitIntoPages(text);
  const selected = selectRelevantHeadings(toc, question, 4);
  const refs = selected.map((s) => ({ title: s.title, pageStart: s.pageStart, pageEnd: s.pageEnd, text: gatherPagesContext(pages, s.pageStart, s.pageEnd) }));

  const prompt = `Reference sections (each with title and pages):\n\n${refs
    .map((r) => `Title: ${r.title}\nPages: ${r.pageStart}-${r.pageEnd}\nText:\n${truncate(r.text, 2500)}`)
    .join("\n\n---\n\n")}\n\nQuestion: ${question}\n\nAnswer with citations like (p. N).`;

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: system },
      { role: "user", content: prompt },
    ],
    temperature: 0.2,
  });
  const answer = completion.choices?.[0]?.message?.content ?? "";

  return Response.json({ answer, selected });
}

function truncate(s: string, max: number): string {
  return s.length > max ? s.slice(0, max) + "\n..." : s;
}


