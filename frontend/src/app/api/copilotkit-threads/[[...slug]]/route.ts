import { createCopilotRuntimeHandler } from "@copilotkit/runtime/v2";

import { threadsRuntime } from "@/copilotkit/basics-more/threads-runtime";

/**
 * The Threads runtime: Intelligence when CPK_INTELLIGENCE_API_KEY is set, SSE +
 * in-memory otherwise. Only the Threads Drawer and Headless Threads demos use
 * it. `lib/intelligence.ts` (the landing page's Connection panel) probes its
 * `/info`.
 *
 * GET serves `/info` and the thread list; PATCH/DELETE are rename, archive and
 * delete — without them the row actions fail with 405.
 */
const handler = createCopilotRuntimeHandler({
  runtime: threadsRuntime,
  basePath: "/api/copilotkit-threads",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
