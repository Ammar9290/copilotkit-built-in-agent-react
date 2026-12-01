import "server-only";

import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { createOguiAgent } from "@/copilotkit/genui-main/factory/ogui-factory";

// Dedicated runtime for the Open Generative UI demo.
//
// Isolated because the `openGenerativeUI` runtime flag advertises
// `openGenerativeUIEnabled: true` on the probe, which causes the
// CopilotKit provider's setTools effect to behave differently from the
// default tools-only runtime. Keeping it on its own basePath avoids
// cross-talk with other demos.
//
// Server-side config is identical for the minimal and advanced cells —
// the advanced behaviour (sandbox -> host function calls) is wired
// entirely on the frontend via `openGenerativeUI.sandboxFunctions` on
// the provider. The single `openGenerativeUI` flag below turns on
// Open Generative UI for the listed agent(s).
// @region[minimal-runtime-flag]
// @region[advanced-runtime-config]
const runtime = new CopilotRuntime({
  agents: {
    "open-gen-ui": createOguiAgent(),
    "open-gen-ui-advanced": createOguiAgent(),
  },
  runner: new InMemoryAgentRunner(),
  openGenerativeUI: {
    agents: ["open-gen-ui", "open-gen-ui-advanced"],
  },
});
// @endregion[advanced-runtime-config]
// @endregion[minimal-runtime-flag]

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-ogui",
  mode: "single-route",
});

// [harness] Showcase-only plumbing dropped here: `withForwardedHeaders` (aimock
// header forwarding) and `withProbeCompat` (404->400 probe shim). The handler
// is exported directly.
export { handler as GET, handler as POST, handler as OPTIONS };
