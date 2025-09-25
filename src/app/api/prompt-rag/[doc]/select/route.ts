import { NextRequest } from "next/server";
import { loadSampleDocText, loadProvidedTOC, selectRelevantHeadings } from "@/app/lib/promptRag";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  ctx: { params: { doc: string } }
) {
  const { query, k } = await req.json();
  const docKey = ctx.params.doc === "scheduling" ? "scheduling" : "discovery";
  const text = await loadSampleDocText(docKey);
  const toc = await loadProvidedTOC(docKey);
  const selected = selectRelevantHeadings(toc, String(query ?? ""), Number(k ?? 3));
  return Response.json({ selected });
}


