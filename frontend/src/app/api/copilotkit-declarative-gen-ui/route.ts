import "server-only";

import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { createDeclarativeGenUIAgent } from "@/copilotkit/genui-main/factory/a2ui-factory";

// Dedicated runtime for the Declarative Generative UI (A2UI — Dynamic
// Schema) demo.
//
// `a2ui.injectA2UITool: false` — the backend factory owns the
// `generate_a2ui` tool itself (see `src/lib/factory/a2ui-factory.ts`), so
// the runtime MUST NOT auto-inject its own A2UI tool on top. The A2UI
// middleware still runs — it serialises the registered client catalog
// schema into the agent's `input.context` so the secondary LLM inside
// `generate_a2ui` knows which components to emit, and it still detects the
// `a2ui_operations` container in the tool result and streams rendered
// surfaces to the frontend.
const runtime = new CopilotRuntime({
  agents: { "declarative-gen-ui": createDeclarativeGenUIAgent() },
  runner: new InMemoryAgentRunner(),
  a2ui: {
    injectA2UITool: false,
    // Models follow the tool-usage guide and omit `catalogId`, and the
    // middleware then falls back to the unregistered spec basic catalog
    // ("Catalog not found" render error). Pin the catalog the page registers.
    defaultCatalogId: "declarative-gen-ui-catalog",
  },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-declarative-gen-ui",
  mode: "single-route",
});

// [harness] Showcase-only plumbing dropped here: `withForwardedHeaders` (aimock
// header forwarding) and `withProbeCompat` (404->400 probe shim). The handler
// is exported directly.
export { handler as GET, handler as POST, handler as OPTIONS };
