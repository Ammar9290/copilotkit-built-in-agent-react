import "server-only";

// Dedicated runtime for the BYOC hashbrown demo.
//
// Built-in-agent factory with a sales-dashboard system prompt and OpenAI
// `response_format: { type: "json_object" }` so the model can only emit a
// single JSON object — exactly what the hashbrown `useJsonParser` consumes.

import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { createByocHashbrownAgent } from "@/copilotkit/genui-main/factory/byoc-hashbrown-factory";

const runtime = new CopilotRuntime({
  agents: { "declarative-hashbrown-demo": createByocHashbrownAgent() },
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-declarative-hashbrown",
  mode: "single-route",
});

// [harness] Showcase-only plumbing dropped here: `withForwardedHeaders` (aimock
// header forwarding) and `withProbeCompat` (404->400 probe shim). The handler
// is exported directly.
export { handler as GET, handler as POST, handler as OPTIONS };
