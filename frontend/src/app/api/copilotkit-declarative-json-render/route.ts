import "server-only";

// Dedicated runtime for the BYOC json-render demo.
//
// Built-in-agent factory with a sales-dashboard system prompt and OpenAI
// `response_format: { type: "json_object" }` so the model emits exactly
// one JSON object — what `<Renderer />` consumes as a flat
// `{ root, elements }` spec.

import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { createByocJsonRenderAgent } from "@/copilotkit/genui-main/factory/byoc-json-render-factory";

const runtime = new CopilotRuntime({
  agents: { byoc_json_render: createByocJsonRenderAgent() },
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-declarative-json-render",
  mode: "single-route",
});

// [harness] Showcase-only plumbing dropped here: `withForwardedHeaders` (aimock
// header forwarding) and `withProbeCompat` (404->400 probe shim). The handler
// is exported directly.
export { handler as GET, handler as POST, handler as OPTIONS };
