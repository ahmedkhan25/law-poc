import {
  CopilotRuntime,
  OpenAIAdapter,
  copilotRuntimeNextJSAppRouterEndpoint,
} from "@copilotkit/runtime";
import { NextRequest } from "next/server";
// Use default adapter; it reads OPENAI_API_KEY from env
const serviceAdapter = new OpenAIAdapter();

const runtime = new CopilotRuntime({
  // For this POC we don't configure external agents.
});

export const dynamic = "force-dynamic";

export const POST = async (req: NextRequest) => {
  // Basic debug: log minimal request metadata (not body)
  try {
    console.log("[CopilotKit] POST /api/copilotkit", {
      contentType: req.headers.get("content-type"),
      userAgent: req.headers.get("user-agent"),
    });
  } catch {}
  const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
    runtime,
    serviceAdapter,
    endpoint: "/api/copilotkit",
  });

  const res = await handleRequest(req);
  return res;
};


