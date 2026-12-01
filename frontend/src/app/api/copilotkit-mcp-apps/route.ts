import "server-only";

import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { createMcpAppsAgent } from "@/copilotkit/genui-main/factory/mcp-apps-factory";
import { createBuiltInAgent } from "@/copilotkit/genui-main/factory/tanstack-factory";

// @region[runtime-mcpapps-config]
// Dedicated runtime for the MCP Apps demo.
//
// `mcpApps.servers` auto-applies the MCP Apps middleware to every registered
// agent: the middleware exposes the remote MCP server's tools to the agent at
// request time and emits the activity events that CopilotKit's built-in
// `MCPAppsActivityRenderer` renders inline as a sandboxed iframe.
const runtime = new CopilotRuntime({
  agents: {
    "mcp-apps": createMcpAppsAgent(),
    // headless-complete shares this runtime because its cell also exercises
    // MCP Apps rendering (via a hand-rolled useRenderActivityMessage in
    // use-rendered-messages.tsx). Mirrors the LGP reference route.
    "headless-complete": createBuiltInAgent(),
  },
  runner: new InMemoryAgentRunner(),
  mcpApps: {
    servers: [
      {
        type: "http",
        url: process.env.MCP_SERVER_URL || "https://mcp.excalidraw.com",
        // Always pin a stable serverId — without it CopilotKit hashes the URL
        // and a URL change silently breaks restoration of persisted MCP apps.
        serverId: "excalidraw",
      },
    ],
  },
});
// @endregion[runtime-mcpapps-config]

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-mcp-apps",
  mode: "single-route",
});

// [harness] Showcase-only plumbing dropped here: `withForwardedHeaders` (aimock
// header forwarding) and `withProbeCompat` (404->400 probe shim). The handler
// is exported directly.
export { handler as GET, handler as POST, handler as OPTIONS };
