# Findings: CopilotKit docs, Built-in Agent + React

Open doc defects for https://docs.copilotkit.ai/quickstart (React, no agent backend, so the agent is CopilotKit's `BuiltInAgent`; pages at the docs site root), found by following each page verbatim in this harness. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/react-core` / `@copilotkit/runtime` / `@copilotkit/core` ^1.92.0, `@ag-ui/client` ^1.0.5, `next` 16.4.6, `react` 19.3.1 · `BuiltInAgent`, model `openai:gpt-6-luna` · Node, npm · Microsoft Windows 11 Pro · docs snapshot in `doc-snapshot/` (2026-10-30). CI installs npm `latest` CopilotKit / AG-UI each run.

## Dev blockers (seen with `npm run dev` and normal use of the page)

Causes below re-probed 2026-12-22 (2 runs each) on the installed CopilotKit 1.92.0 (npm `latest` is 1.93.1, not installed here), `@tanstack/ai` 0.71.0.

### [Pausing the Agent for Input](https://docs.copilotkit.ai/human-in-the-loop/useInterrupt) · [Headless Interrupts](https://docs.copilotkit.ai/human-in-the-loop/headless)
**#1 The Built-in Agent never emits an interrupt, so neither interrupt UI appears.**
- **Doc:** both pages resolve a pending AG-UI interrupt (`useInterrupt` / the headless hooks), and their own callout says "On the Built-in Agent, interrupts are temporarily unavailable."
- **Result:** the agent answers in text ("What days and times work for you…?"); no `RUN_FINISHED` with `outcome.type === "interrupt"`, so the time picker / slot buttons never render (2/2 each). The runtime's `/info` still advertises `humanInTheLoop.interrupts: true` for `BuiltInAgent`.
- **Cause:** library limitation the page admits; the pages sit in the Built-in Agent docs with code that cannot work on it (doc defect).

### [Surfaces](https://docs.copilotkit.ai/generative-ui/components/surfaces)
**#2 The page's example prompt gets a clarifying question; nothing renders in the surface.**
- **Doc:** Now "show me cheap running shoes" swaps the row.
- **Result:** the agent replies "What's your budget, and are you looking for men's or women's running shoes?" and never calls `render_ui`; the row is unchanged (2/2).
- **Cause:** doc defect, same as #5: the prompt and setup give the agent nothing to show, so it asks instead of rendering (model-dependent).

### [MCP Servers](https://docs.copilotkit.ai/mcp-servers)
**#4 The MCP tool runs, but the agent stops after the call and the chat shows nothing.**
- **Doc:** every sample is `new BuiltInAgent({ model: "openai:gpt-6-luna", mcpServers: [...] })`, with no `maxSteps`.
- **Result:** the server connects and the tool runs (`echo` → `Echo: hello`), then the run ends with `finishReason: "tool-calls"` and no reply; with no tool renderer the chat is empty (console: `The agent called the tool "echo", and no renderer is registered for it`) (2/2).
- **Cause:** `BuiltInAgent`'s `maxSteps` defaults to 1, so the model never gets a step to answer with the result; the page never mentions `maxSteps` (doc defect on top of the library default).

### [Components and surfaces](https://docs.copilotkit.ai/generative-ui/components)
**#5 The page's "Ask for something visual" prompt gets a clarifying question; no table renders.**
- **Doc:** "send: `Compare the Starter, Team, and Enterprise plans in a table` … The table fills in while the agent writes it."
- **Result:** the page's agent (route verbatim) replies "Which product or service are these plans for? If you share the pricing page or plan details, I can compare them in a table." and never calls `render_ui` (2/2). With the plan data written into the prompt, `render_ui` runs and the table renders, so the render path itself works.
- **Cause:** doc defect: the example prompt carries no plan data and the setup gives the agent none, so the promised table does not appear (model-dependent).

### [State and actions](https://docs.copilotkit.ai/generative-ui/components/state-and-actions)
**#8 The model wraps the cards in a `Column` the page's catalog lacks; the surface is rejected and nothing renders.**
- **Doc:** the `shopUI` catalog has one component, `ProductCard` (with `bind` for `inCart`); the page asks for several cards.
- **Error:** `render_ui` result `{"status":"rendered","applied":0,"rejected":[{"reason":"component \"root\": unknown component \"Column\""},{"reason":"surface \"products-surface\" does not exist; send createSurface first"}]}`; the chat shows an empty assistant message.
- **Result:** 2/2 fail (one earlier run the same day emitted two root cards and rendered).
- **Cause:** doc defect: a one-component catalog with no layout component for a multi-card answer (model-dependent).

### [Transports](https://docs.copilotkit.ai/generative-ui/components/transports)
**#9 The agent answers with a question and renders no table.**
- **Result:** with the Components page's prompt, the agent replies "Which product or service are you comparing? Share its pricing page or plan details…" and calls no tool (2/2).
- **Cause:** doc defect, same as #5.

### [Dynamic Schema A2UI](https://docs.copilotkit.ai/generative-ui/a2ui/dynamic-schema)
**#11 Every `generate_a2ui` call errors, so the dashboard never renders.**
- **Doc:** "send `Show me my sales dashboard for this quarter`. The dashboard renders in the chat"; for the TypeScript tool the page links the [Built-in Agent example](https://github.com/CopilotKit/CopilotKit/blob/main/showcase/integrations/built-in-agent/src/lib/factory/a2ui-factory.ts) (the code this route runs, from the page's embedded demo).
- **Error:** tool result `{"error":"Secondary LLM returned a non-string result (expected a JSON string) — cannot parse the A2UI schema."}`; agent: "I couldn't render the dashboard just now—the dashboard renderer returned an error." (2/2).
- **Cause:** the example calls `chat({ ..., stream: false })` and expects a string; `@tanstack/ai` 0.71.0 returns a `ChatResult` (`{ text, chunks }`). The doc-linked example is out of date with TanStack AI (doc defect).

## Minor notes

- Next.js dev "N Issues" badge hidden with `devIndicators: false` (HARNESS, QA-RULES §1).

- [Prebuilt Components](https://docs.copilotkit.ai/prebuilt-components) now redirects to `prebuilt-components/chat` (2026-12-02), so that entry is retired (`reachable: none`) and covered by CopilotChat; harness code kept.

## Build-only

- Sample type errors kept verbatim (Slots implicit `any` / `data-testid`, `useDefaultRenderTool` `args`, `msg.content` as a React child, Programmatic Control tool-message lookup); `next.config.ts` sets `ignoreBuildErrors`.
