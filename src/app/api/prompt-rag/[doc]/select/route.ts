import { NextRequest } from "next/server";
import { loadProvidedTOC, selectRelevantHeadings } from "@/app/lib/promptRag";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ doc: string }> }
) {
  const { query, k } = await req.json();
  const { doc } = await ctx.params;
  const docKey = doc === "scheduling" ? "scheduling" : "discovery";
  const toc = await loadProvidedTOC(docKey);
  const selected = selectRelevantHeadings(toc, String(query ?? ""), Number(k ?? 3));
  return Response.json({ selected });
}


