import { NextRequest } from "next/server";
import { loadProvidedTOC, TocItem } from "@/app/lib/promptRag";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  ctx: { params: { doc: string } }
) {
  const docKey = ctx.params.doc === "scheduling" ? "scheduling" : "discovery";
  const toc: TocItem[] = await loadProvidedTOC(docKey);
  return Response.json({ toc });
}


