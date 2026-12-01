import "server-only";

import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { createA2UIFixedSchemaAgent } from "@/copilotkit/genui-main/factory/a2ui-fixed-schema-factory";

// Dedicated runtime for the A2UI — Fixed Schema demo.
//
// `a2ui.injectA2UITool: false` — the backend factory owns the
// `display_flight` tool which emits its own `a2ui_operations` container
// (see src/lib/factory/a2ui-fixed-schema-factory.ts). The A2UI middleware
// still runs so it detects the container in tool results and forwards the
// rendered surface to the frontend renderer; we just don't want it to also
// inject a runtime `render_a2ui` tool on top of our own.
const runtime = new CopilotRuntime({
  agents: { "a2ui-fixed-schema": createA2UIFixedSchemaAgent() },
  runner: new InMemoryAgentRunner(),
  a2ui: {
    injectA2UITool: false,
  },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-a2ui-fixed-schema",
  mode: "single-route",
});

// [harness] Showcase-only plumbing dropped here: `withForwardedHeaders` (aimock
// header forwarding) and `withProbeCompat` (404->400 probe shim). The handler
// is exported directly.
export { handler as GET, handler as POST, handler as OPTIONS };
