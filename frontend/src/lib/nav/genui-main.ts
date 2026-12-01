import type { RouteMeta } from "@/lib/nav-config";

/**
 * Generative UI nav entries owned by the "genui-main" section, split into the
 * three runs of the sidebar it owns (Components and surfaces sits between
 * `head` and `declarativeTail` and is owned by genui-components.ts).
 */

/** Every TanStack-backed demo here hits the same installed-version break. */
const TANSTACK_NOTE =
  "Backend is the Code tab's TanStack factory. Installed @tanstack/ai 1.0.1 makes chat() throw “needs a threadId”; the showcase pins 0.35.0 / ai-openai 0.15.6. Runs once those pins are installed.";

/** Overview, then Controlled (Components as Tools, Tool Call Rendering, State Rendering). */
export const head: RouteMeta[] = [
  {
    path: "/generative-ui",
    title: "Overview",
    docPath: "/generative-ui",
    summary:
      "The sidebar's Generative UI overview. The live URL redirects to Components as Tools and serves the same markdown, so there is no separate content to test.",
    status: "reference",
    statusNote:
      "/generative-ui redirects to /generative-ui/tool-based; its .md is byte-identical to that page.",
  },
  {
    path: "/generative-ui/tool-based",
    title: "Components as Tools",
    docPath: "/generative-ui/tool-based",
    folder: "Controlled",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "useComponent registers a React chart as a frontend tool; the agent calls render_bar_chart / render_pie_chart and the chart paints inline with the tool args as props.",
    status: "partial",
    statusNote: `Prose config/factory modes are AI SDK–based and expected to run. Code-tab mode: ${TANSTACK_NOTE}`,
  },
  {
    path: "/generative-ui/tool-rendering",
    title: "Tool Call Rendering",
    docPath: "/generative-ui/tool-rendering",
    folder: "Controlled",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "useRenderTool per-tool cards for backend tools (weather, flights, stock, d20) plus a wildcard via useDefaultRenderTool — default card and custom card variants.",
    status: "broken",
    statusNote: TANSTACK_NOTE,
  },
  {
    path: "/generative-ui/state-rendering",
    title: "State Rendering",
    docPath: "/generative-ui/state-rendering",
    folder: "Controlled",
    summary:
      "Sidebar entry with no built-in-agent page: the URL 308-redirects to the LangGraph Python version.",
    status: "broken",
    statusNote:
      "308 → /langgraph-python/generative-ui/state-rendering. Not documented for the built-in agent; no demo built.",
  },
];

/** Declarative after Components and surfaces: A2UI (+ Dynamic, Fixed), JSON Render, Hashbrown. */
export const declarativeTail: RouteMeta[] = [
  {
    path: "/generative-ui/a2ui",
    title: "A2UI",
    docPath: "/generative-ui/a2ui",
    folder: "Declarative › A2UI",
    summary:
      "How A2UI v0.9 surfaces are switched on: a catalog on the provider, or an a2ui block on the runtime, and what injectA2UITool changes.",
    status: "reference",
    statusNote: "Overview page; its two approaches are exercised by the next two routes.",
  },
  {
    path: "/generative-ui/a2ui/dynamic-schema",
    title: "Dynamic Schema A2UI",
    docPath: "/generative-ui/a2ui/dynamic-schema",
    folder: "Declarative › A2UI",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "A BYOC catalog (definitions + renderers + createCatalog) on the provider; the agent's generate_a2ui tool runs a second LLM that composes a sales dashboard from it.",
    status: "broken",
    statusNote: TANSTACK_NOTE,
  },
  {
    path: "/generative-ui/a2ui/fixed-schema",
    title: "Fixed Schema A2UI",
    docPath: "/generative-ui/a2ui/fixed-schema",
    folder: "Declarative › A2UI",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "A flight card schema fixed in the agent; display_flight returns createSurface + updateComponents + updateDataModel and a 5-component catalog renders it.",
    status: "broken",
    statusNote: TANSTACK_NOTE,
  },
  {
    path: "/generative-ui/json-render",
    title: "JSON Render",
    docPath: "/generative-ui/json-render",
    folder: "Declarative",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "The agent answers with a { root, elements } JSON spec; a custom assistantMessage slot renders it through a @json-render/react registry.",
    status: "broken",
    statusNote: `${TANSTACK_NOTE} Also: doc names @json-render/* 0.18.0, installed 0.21.3.`,
  },
  {
    path: "/generative-ui/hashbrown",
    title: "Hashbrown",
    docPath: "/generative-ui/hashbrown",
    folder: "Declarative",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "The agent streams a { ui: [...] } object; Hashbrown's progressive JSON parser renders finished kit components while the rest streams.",
    status: "broken",
    statusNote: `${TANSTACK_NOTE} Also: doc pins @hashbrownai/* 0.5.0-beta.4, installed 0.7.0.`,
  },
];

/** Open-ended: MCP Apps, Open Generative UI. */
export const openEnded: RouteMeta[] = [
  {
    path: "/generative-ui/mcp-apps",
    title: "MCP Apps",
    docPath: "/generative-ui/mcp-apps",
    folder: "Open-ended",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "mcpApps.servers on the runtime points at the hosted Excalidraw MCP server; its UI-resource tools render as sandboxed iframes with no frontend code.",
    status: "broken",
    statusNote: `${TANSTACK_NOTE} Needs outbound access to https://mcp.excalidraw.com (override with MCP_SERVER_URL).`,
  },
  {
    path: "/generative-ui/open-generative-ui",
    title: "Open Generative UI",
    docPath: "/generative-ui/open-generative-ui",
    folder: "Open-ended",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "openGenerativeUI on the runtime lets the agent stream HTML/CSS/JS into a sandboxed iframe; the advanced demo adds host-side sandbox functions.",
    status: "broken",
    statusNote: TANSTACK_NOTE,
  },
];
