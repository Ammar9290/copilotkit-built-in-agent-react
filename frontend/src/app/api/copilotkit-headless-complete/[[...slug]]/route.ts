import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";

import { createBuiltInAgent } from "@/copilotkit/chat/tanstack-factory";

/**
 * Runtime for the Headless UI page's `headless-complete` demo.
 *
 * In the showcase (and in the Code tab of the doc page) this agent is served
 * by `src/app/api/copilotkit-mcp-apps/route.ts`, next to the MCP Apps demo's
 * `"mcp-apps"` agent, so the same `mcpApps.servers` config lets the headless
 * chat render MCP Apps activity. That route belongs to the MCP Apps page in
 * this harness, so the headless-complete agent gets its own copy of the same
 * config here, under its own base path. Only the `headless-complete` entry and
 * the `mcpApps` block are carried over; the showcase's header forwarding and
 * probe-compat wrapper are dropped.
 */
const runtime = new CopilotRuntime({
  agents: {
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

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-headless-complete",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
