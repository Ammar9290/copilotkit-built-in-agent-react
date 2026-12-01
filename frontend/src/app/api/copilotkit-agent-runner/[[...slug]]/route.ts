/**
 * AgentRunner and persistence — "Choosing a runner", with the runner swapped
 * for the page's `MyRunner extends InMemoryAgentRunner` so the extension
 * point is exercised.
 *
 * No memory limits are passed on purpose: the page warns they are
 * process-global, so setting them here would re-bound every other runtime in
 * this harness.
 */
import {
  BuiltInAgent,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";

import { MyRunner } from "@/copilotkit/backend/my-runner";

const runtime = new CopilotRuntime({
  agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
  runner: new MyRunner(),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-agent-runner",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
