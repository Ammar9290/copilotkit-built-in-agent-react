import type { RouteMeta } from "@/lib/nav-config";

/** Getting Started, after Quickstart: Build with agents, Intelligence. */
export const gettingStarted: RouteMeta[] = [
  {
    path: "/build-with-agents",
    title: "Build with agents",
    docPath: "/build-with-agents",
    summary:
      "Giving a coding agent current CopilotKit knowledge: the two CopilotKit skills and the docs MCP server, with per-tool config.",
    status: "reference",
    statusNote:
      "Coding-agent setup, not an app feature — nothing to run inside the harness. Configs shown as published.",
  },
  {
    path: "/intelligence/overview",
    title: "Intelligence",
    docPath: "/intelligence/overview",
    summary:
      "What CopilotKit Intelligence adds (AG-UI Streams, memory, learning, channels, analytics) and how this harness's runtime reports whether it is on.",
    status: "reference",
    statusNote:
      "Requires premium — not testable locally without a CopilotKit Intelligence project. The page shows the live connection readout.",
  },
];

/** Basics, after Chat: Threads (Threads Drawer, Headless Threads), then Frontend-tools. */
export const routes: RouteMeta[] = [
  {
    path: "/prebuilt-components/copilot-threads-drawer",
    title: "Threads Drawer",
    docPath: "/prebuilt-components/copilot-threads-drawer",
    folder: "Threads",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "<CopilotThreadsDrawer> beside a chat under one shared CopilotChatConfigurationProvider — list, switch, start, archive and delete threads with no thread-id wiring.",
    status: "partial",
    statusNote:
      "Requires CopilotKit Intelligence (CPK_INTELLIGENCE_API_KEY). Without it the drawer shows its locked Upgrade view. Not browser-verified.",
  },
  {
    path: "/headless-threads",
    title: "Headless Threads",
    docPath: "/headless-threads",
    folder: "Threads",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "A custom thread list over useThreads (rename, archive, delete, pagination) handing the selected threadId to <CopilotChat>, plus a thread-pinned useAgent.",
    status: "partial",
    statusNote:
      "Persistence and realtime sync require CopilotKit Intelligence; without a key the list is in-memory for the dev server's lifetime. Not browser-verified.",
  },
  {
    path: "/frontend-tools",
    title: "Frontend Tools",
    docPath: "/frontend-tools",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "A browser-side tool (useFrontendTool change_background) the agent calls to restyle the page; plus an async handler with a render function.",
    status: "partial",
    statusNote: "Typechecks; not browser-verified.",
  },
];
