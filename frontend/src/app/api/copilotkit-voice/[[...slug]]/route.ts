// The Voice page's runtime route, as published (Backend › Next.js API route).
//
// Harness changes: `@/lib/factory/tanstack-factory` and
// `@/lib/transcription-service` are imported from `@/copilotkit/chat/`, and the
// showcase-only `withForwardedHeaders` wrapper (aimock header forwarding) is
// dropped — each verb calls `getHandler()(req)` directly.

import type { NextRequest } from "next/server";
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { createBuiltInAgent } from "@/copilotkit/chat/tanstack-factory";
import { createTranscriptionService } from "@/copilotkit/chat/transcription-service";

let cachedHandler: ((req: Request) => Promise<Response>) | null = null;
function getHandler(): (req: Request) => Promise<Response> {
  if (cachedHandler) return cachedHandler;

  const runtime = new CopilotRuntime({
    agents: { "voice-demo": createBuiltInAgent() },
    runner: new InMemoryAgentRunner(),
    transcriptionService: createTranscriptionService(),
  });

  cachedHandler = createCopilotRuntimeHandler({
    runtime,
    basePath: "/api/copilotkit-voice",
  });
  return cachedHandler;
}

export const POST = (req: NextRequest) => getHandler()(req);
export const GET = (req: NextRequest) => getHandler()(req);
export const PUT = (req: NextRequest) => getHandler()(req);
export const DELETE = (req: NextRequest) => getHandler()(req);
