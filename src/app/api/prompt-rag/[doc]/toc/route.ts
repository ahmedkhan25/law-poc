import { NextRequest } from "next/server";
import { loadProvidedTOC, TocItem } from "@/app/lib/promptRag";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  ctx: { params: Promise<{ doc: string }> }
) {
  const { doc } = await ctx.params;
  const docKey = doc === "scheduling" ? "scheduling" : "discovery";
  const toc: TocItem[] = await loadProvidedTOC(docKey);
  return Response.json({ toc });
}


