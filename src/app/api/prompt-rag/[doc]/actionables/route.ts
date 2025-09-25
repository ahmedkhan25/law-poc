import { NextRequest } from "next/server";
import OpenAI from "openai";
import { loadSampleDocText, loadProvidedTOC, splitIntoPages, gatherPagesContext, selectRelevantHeadings } from "@/app/lib/promptRag";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  ctx: { params: { doc: string } }
) {
  const docKey = ctx.params.doc === "scheduling" ? "scheduling" : "discovery";
  try {
    const [text, toc] = await Promise.all([
      loadSampleDocText(docKey),
      loadProvidedTOC(docKey),
    ]);
    const pages = splitIntoPages(text);
    const query = "deadlines obligations tasks due submit file serve respond interrogatories motions conference pretrial scheduling";
    const top = selectRelevantHeadings(toc, query, docKey === "scheduling" ? 6 : 8);
    const refs = top.map((s) => ({ title: s.title, pageStart: s.pageStart, pageEnd: s.pageEnd, text: gatherPagesContext(pages, s.pageStart, s.pageEnd) }));

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const sys = `You are a legal assistant. Extract actionable items from the provided reference text.
Return STRICT JSON array with fields: type ("deadline"|"obligation"|"task"), description, date (optional), citation { page, excerpt }.`;
    const user = `Reference sections:\n\n${refs
      .map((r) => `Title: ${r.title}\nPages: ${r.pageStart}-${r.pageEnd}\nText:\n${truncate(r.text, 2500)}`)
      .join("\n\n---\n\n")}\n\nTask: Extract actionable items. If none, return [].`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: sys },
        { role: "user", content: user },
      ],
      temperature: 0.2,
      response_format: { type: "json_object" },
    });
    const content = completion.choices?.[0]?.message?.content ?? "{}";
    const parsed = safeParse(content);
    const actionables = Array.isArray(parsed) ? parsed : parsed?.actionables ?? [];
    return Response.json({ actionables });
  } catch (e: any) {
    return new Response(`Failed to extract actionables: ${e?.message ?? e}`, { status: 500 });
  }
}

function truncate(s: string, max: number): string {
  return s.length > max ? s.slice(0, max) + "\n..." : s;
}

function safeParse(s: string): any {
  try { return JSON.parse(s); } catch { return []; }
}


