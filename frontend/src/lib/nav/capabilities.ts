import type { RouteMeta } from "@/lib/nav-config";

/** Nav entries for this section, in doc-sidebar order. Edit only this file. */
export const routes: RouteMeta[] = [
  {
    path: "/multi-agent/subagents",
    title: "Sub-agents",
    docPath: "/multi-agent/subagents",
    summary:
      "A supervisor whose tools are three nested TanStack AI agents (research, writing, critique), with a live delegation log driven by a STATE_DELTA on /delegations.",
    status: "broken",
    statusNote:
      "Published factory targets @tanstack/ai 0.35; the installed 1.0.1 throws `chat() needs a threadId` because neither published chat() call passes one. Kept verbatim.",
    hasDemo: true,
    nestedProvider: true,
  },
  {
    path: "/server-tools",
    title: "Server Tools",
    docPath: "/server-tools",
    folder: "Built-in Agent",
    summary:
      "defineTool with a Zod schema, executed in the runtime: the page's getWeather on an agent with maxSteps: 2.",
    status: "partial",
    statusNote: "Typechecks; not browser-verified. Other samples call undefined helpers and are shown as code only.",
    hasDemo: true,
  },
  {
    path: "/mcp-servers",
    title: "MCP Servers",
    docPath: "/mcp-servers",
    folder: "Built-in Agent",
    summary:
      "Every mcpServers and mcpClients sample on the page, pointed at the local MCP reference server and selectable in one chat.",
    status: "partial",
    statusNote:
      "Needs `npm run mcp:everything` (HTTP :8471) and `npm run mcp:everything:sse` (SSE :8472). Not browser-verified.",
    hasDemo: true,
    nestedProvider: true,
  },
  {
    path: "/model-selection",
    title: "Model Selection",
    docPath: "/model-selection",
    folder: "Built-in Agent",
    summary:
      "All provider:model specifiers in the page's tables — the four printed samples on their own agents, the rest via overridableProperties: [\"model\"].",
    status: "partial",
    statusNote: "Typechecks; not browser-verified. MiniMax rows need MINIMAX_API_KEY.",
    hasDemo: true,
    nestedProvider: true,
  },
  {
    path: "/advanced-configuration",
    title: "Advanced Configuration",
    docPath: "/advanced-configuration",
    folder: "Built-in Agent",
    summary:
      "Each runnable constructor sample as its own agent, plus provider properties exercising the overridableProperties whitelist.",
    status: "partial",
    statusNote:
      "Typechecks; not browser-verified. temperature on gpt-6-luna may be rejected by OpenAI if it is a reasoning model.",
    hasDemo: true,
    nestedProvider: true,
  },
];
