/**
 * Copilot Runtime page, assembled from its own samples:
 *
 * - the route file from "Setting up the runtime" (explicit InMemoryAgentRunner,
 *   createCopilotRuntimeHandler, four verb exports);
 * - `agents` filled with the page's "The default agent" sample, since the
 *   published route leaves it as `// your agents go here`;
 * - `forwardHeaders` from "Configuring the policy".
 *
 * Mounted at its own path (basePath to match) so the shared /api/copilotkit
 * stays the Quickstart's.
 */
import {
  BuiltInAgent,
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    // Frontend components use this agent unless given another agentId.
    default: new BuiltInAgent({ model: "openai:gpt-6-luna" }),
  },
  runner: new InMemoryAgentRunner(),
  forwardHeaders: {
    // Strip additional headers on top of the default denylist:
    deny: ["x-internal-debug"],
    denyPrefixes: ["x-acme-"],
  },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-copilot-runtime",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
