import type { RouteMeta } from "@/lib/nav-config";

/** Nav entries for this section, in doc-sidebar order. Edit only this file. */
export const routes: RouteMeta[] = [
  {
    path: "/shared-state",
    hasDemo: true,
    nestedProvider: true,
    folder: "Shared state",
    title: "Shared State",
    docPath: "/shared-state",
    summary:
      "One state object both sides write: the UI through agent.setState (preferences), the agent through its built-in AG-UI state tools (notes).",
    status: "partial",
    statusNote:
      "Frontend is the shared-state-read-write showcase demo, verbatim. The page's agent sample references an undefined SYSTEM_PROMPT (harness stand-in supplied) and sets no maxSteps, so state-writing turns end on the tool call.",
  },
  {
    path: "/shared-state/rendering-in-app",
    hasDemo: true,
    nestedProvider: true,
    folder: "Shared state",
    title: "Render agent state in your app",
    docPath: "/shared-state/rendering-in-app",
    summary:
      "A Canvas outside the chat reads agent.state via useAgent, seeds missing keys, and writes back with toggleItem.",
    status: "partial",
    statusNote:
      "Canvas.tsx and app/page.tsx are verbatim on the default agent; the bare toggleItem fragment is wired to buttons in a second view.",
  },
  {
    path: "/shared-state/streaming",
    folder: "Shared state",
    title: "State Streaming",
    docPath: "/shared-state/streaming",
    summary: "Streaming a tool argument into a state key token by token.",
    status: "broken",
    statusNote:
      "Not documented for the built-in agent: the sidebar link 308-redirects to /langgraph-python/shared-state/streaming, and Shared State says the feature is not available on this framework yet. No demo.",
  },
  {
    path: "/shared-state/agent-readonly",
    hasDemo: true,
    nestedProvider: true,
    folder: "Shared state",
    title: "Agent Read-Only Context",
    docPath: "/shared-state/agent-readonly",
    summary:
      "useAgentContext publishes name, timezone and recent activity as read-only context the agent sees on every run.",
    status: "partial",
    statusNote: "The readonly-state-agent-context demo from the Code tab, verbatim, on a config-mode agent.",
  },
  {
    path: "/human-in-the-loop",
    hasDemo: true,
    nestedProvider: true,
    folder: "Human-in-the-loop",
    title: "HITL Overview",
    docPath: "/human-in-the-loop",
    summary:
      "useHumanInTheLoop: the model calls book_call, the run waits on a time-picker card, and the pick goes back as the tool result.",
    status: "partial",
    statusNote:
      "Pattern 1 (hitl-in-chat) verbatim. Pattern 2 (useInterrupt) lives on its own route; the page says interrupts are unavailable on the built-in agent.",
  },
  {
    path: "/human-in-the-loop/useInterrupt",
    hasDemo: true,
    nestedProvider: true,
    folder: "Human-in-the-loop",
    title: "Pausing the Agent for Input",
    docPath: "/human-in-the-loop/useInterrupt",
    summary:
      "useInterrupt renders an agent-emitted interrupt in the chat and resumes the run with resolve().",
    status: "broken",
    statusNote:
      "The page itself says interrupts are temporarily unavailable on the built-in agent. The gen-ui-interrupt demo is mounted verbatim, but nothing on this backend emits an interrupt, so the picker never appears.",
  },
  {
    path: "/human-in-the-loop/headless",
    hasDemo: true,
    nestedProvider: true,
    folder: "Human-in-the-loop",
    title: "Headless Interrupts",
    docPath: "/human-in-the-loop/headless",
    summary:
      "A home-made useHeadlessInterrupt: agent.subscribe catches on_interrupt, an app-surface picker resumes via copilotkit.runAgent.",
    status: "broken",
    statusNote:
      "Same as useInterrupt: the page says this needs interrupts, which the built-in agent does not emit. The interrupt-headless demo is mounted verbatim; the app surface stays on its empty state.",
  },
  {
    path: "/human-in-the-loop/governed-actions",
    hasDemo: true,
    folder: "Human-in-the-loop",
    title: "Governed Action Approval UI",
    docPath: "/human-in-the-loop/governed-actions",
    summary:
      "approve_governed_action renders a policy card that auto-resolves allow/deny and waits for a click on require_approval.",
    status: "partial",
    statusNote:
      "Both published components mounted verbatim on the default agent; only the useHumanInTheLoop one can fire. z.record(z.unknown()) is zod-3 syntax.",
  },
  {
    path: "/webmcp",
    hasDemo: true,
    title: "WebMCP",
    docPath: "/webmcp",
    summary: "A frontend tool mirrored onto document.modelContext for WebMCP-aware browser agents.",
    status: "partial",
    statusNote:
      "Registration is verbatim, but both samples call searchOrders(), which the page never defines, so every call throws. Needs Chrome 149+ with WebMCP enabled.",
  },
];
