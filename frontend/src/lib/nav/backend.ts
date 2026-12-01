import type { RouteMeta } from "@/lib/nav-config";

/** Nav entries for this section, in doc-sidebar order. Edit only this file. */
export const routes: RouteMeta[] = [
  {
    path: "/backend/copilot-runtime",
    title: "Copilot Runtime",
    docPath: "/backend/copilot-runtime",
    folder: "Runtime",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "The page's route file on its own path, with the `default` agent and a forwardHeaders policy, a chat that names no agent, a raw AG-UI event log, and /info probes.",
    status: "partial",
    statusNote: "Typechecks; not yet browser-verified.",
  },
  {
    path: "/backend/runtime-endpoints",
    title: "Runtime HTTP endpoints",
    docPath: "/backend/runtime-endpoints",
    folder: "Runtime",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "useSingleEndpoint omitted / false / true against the multi-route runtime, plus a probe panel that hits each documented route and compares status codes with the page.",
    status: "partial",
    statusNote: "Typechecks; not yet browser-verified.",
  },
  {
    path: "/backend/custom-agent",
    title: "Use any model router",
    docPath: "/backend/custom-agent",
    folder: "Runtime",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "BuiltInAgent factory mode: every AI SDK, TanStack AI and custom-generator sample registered as its own agent, switchable beside the raw event stream.",
    status: "partial",
    statusNote:
      "TanStack samples fail tsc against @tanstack/ai@1.0.1 (threadId required) — kept verbatim. Quick Start · Custom is expected to RUN_ERROR (placeholder URL). Reasoning needs ANTHROPIC_API_KEY.",
  },
  {
    path: "/backend/custom-ag-ui-agent",
    title: "Write your own AG-UI agent",
    docPath: "/backend/custom-ag-ui-agent",
    folder: "Runtime",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "The page's EchoAgent and SupportAgent (AbstractAgent subclasses) on their own runtime, plus the SupportAgent without its clone override to reproduce the documented failure.",
    status: "partial",
    statusNote: "Typechecks; not yet browser-verified. No model needed.",
  },
  {
    path: "/backend/agent-runner",
    title: "AgentRunner and persistence",
    docPath: "/backend/agent-runner",
    folder: "Runtime",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "A runtime on the page's MyRunner subclass, a live log of its run()/connect() calls, and a pinned thread id so a reload replays the thread.",
    status: "partial",
    statusNote: "Typechecks; not yet browser-verified. SqliteAgentRunner shown only (package not installed).",
  },
  {
    path: "/backend/message-history",
    title: "Message history",
    docPath: "/backend/message-history",
    folder: "Runtime",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "messageFilter, runtime TrimHistoryMiddleware, and middleware on a self-managed HttpAgent, each against an agent that replies with the messages it received; the page's check script runs on render.",
    status: "partial",
    statusNote: "Typechecks except the doc's check script (one verbatim type error); not yet browser-verified.",
  },
  {
    path: "/backend/self-managed-agents",
    title: "Self-managed agents",
    docPath: "/backend/self-managed-agents",
    folder: "Runtime",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "selfManagedAgents and agents__unsafe_dev_only HttpAgents talking straight to a local AG-UI endpoint, a key collision between them, and the combination with runtimeUrl.",
    status: "partial",
    statusNote: "Enterprise-plan feature; localhost behaviour only. Not yet browser-verified.",
  },
  {
    path: "/backend/ag-ui",
    title: "Connect AG-UI agents",
    docPath: "/backend/ag-ui",
    folder: "Runtime",
    hasDemo: true,
    summary:
      "useAgent on research-agent: the page's AgentStatus/EventLog samples, a live readout of the proxy agent's fields, and a raw AG-UI event debug panel.",
    status: "partial",
    statusNote: "Typechecks; not yet browser-verified.",
  },
  {
    path: "/runtime-server-adapter",
    title: "Deploy to any runtime",
    docPath: "/runtime-server-adapter",
    folder: "Runtime",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "The Next.js App Router adapter live — multi-route, single-route, and the lifecycle-hooks sample on their own paths — with every other framework's sample as reference.",
    status: "partial",
    statusNote: "Typechecks; not yet browser-verified.",
  },
  {
    path: "/auth",
    title: "Authentication",
    docPath: "/auth",
    folder: "Runtime",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "The page's embedded demo: a provider `headers` bearer token and an onRequest hook that 401s without it, with sign-in, sign-out and the rejection surfaced via onError.",
    status: "partial",
    statusNote: "Showcase demo minus aimock plumbing; not yet browser-verified.",
  },
  {
    path: "/inspector",
    title: "Inspector",
    docPath: "/inspector",
    folder: "Debugging",
    hasDemo: true,
    nestedProvider: true,
    summary:
      "Traffic for the development overlay (a chat plus one frontend tool), a live enableInspector={false} switch, and the page's restore snippet on a button.",
    status: "partial",
    statusNote: "Rich Threads / Learning panes require premium — not testable locally.",
  },
];
