/**
 * Write your own AG-UI agent › Register it in the runtime — as published,
 * with two departures:
 *
 * - basePath is this route's own path, so the shared /api/copilotkit stays the
 *   Quickstart's;
 * - two more keys beside `default`: `support` (the page's SupportAgent with
 *   its clone override, on a stand-in client) and `support-no-clone` (the same
 *   agent with the override undone — the page's "symptom" section, runnable).
 */
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { EchoAgent } from "@/copilotkit/backend/echo-agent";
import { SupportAgent } from "@/copilotkit/backend/support-agent";
import {
  cannedSupportClient,
  SupportAgentWithoutClone,
} from "@/copilotkit/backend/support-harness";

const runtime = new CopilotRuntime({
  agents: {
    default: new EchoAgent(),
    support: new SupportAgent(cannedSupportClient),
    "support-no-clone": new SupportAgentWithoutClone(cannedSupportClient),
  },
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-custom-ag-ui-agent",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
