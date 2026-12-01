import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";

import { agents } from "@/copilotkit/agents";

/**
 * The Quickstart's `app/api/copilotkit/[[...slug]]/route.ts`.
 *
 * One harness difference: `agents` is the merged record from
 * `@/copilotkit/agents` (the Quickstart's `default` plus the extra agents other
 * pages register) instead of `{ default: builtInAgent }` inline.
 */
const runtime = new CopilotRuntime({
  agents,
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
