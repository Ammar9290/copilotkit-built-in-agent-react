# Findings: CopilotKit docs, Built-in Agent + React

Open doc defects for https://docs.copilotkit.ai/quickstart (React, no agent backend, so the agent is CopilotKit's `BuiltInAgent`; pages at the docs site root), found by following each page verbatim in this harness. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/react-core` / `@copilotkit/runtime` / `@copilotkit/core` ^1.91.0, `@ag-ui/client` ^1.0.5, `next` 16.4.6, `react` 19.3.1 · `BuiltInAgent`, model `openai:gpt-6-luna` · Node, npm · Microsoft Windows 11 Pro · docs snapshot in `doc-snapshot/` (2026-10-30). CI installs npm `latest` CopilotKit / AG-UI each run.

## Dev blockers (seen with `npm run dev` and normal use of the page)

### [Pausing the Agent for Input](https://docs.copilotkit.ai/human-in-the-loop/useInterrupt) · [Headless Interrupts](https://docs.copilotkit.ai/human-in-the-loop/headless)
**#1 No documented BuiltInAgent setup emits an interrupt, so both interrupt UIs stay idle.**
- **Doc:** `useInterrupt` (gen-ui-interrupt demo) and the headless interrupt sample resolve a pending agent interrupt; the page itself says interrupts are temporarily unavailable on the built-in agent.
- **Result:** both demos mount verbatim, but nothing on this backend emits an AG-UI interrupt, so the picker / app surface stays on its empty state (source harness evidence).

### [Surfaces](https://docs.copilotkit.ai/generative-ui/components/surfaces)
**#2 The agent run fails before any reply (the BuiltInAgent `render_ui` tool schema is rejected), so nothing renders.**
- **Result:** the CI recording failed on 2026-12-07 (run 47831805296); previously ✅, set ❌ by the owner.

### [Theming](https://docs.copilotkit.ai/generative-ui/components/theming)
**#3 The agent run fails before any reply (the BuiltInAgent `render_ui` tool schema is rejected), so nothing renders.**
- **Result:** the CI recording failed on 2026-12-07 (run 47831805296); previously ✅, set ❌ by the owner.

### [MCP Servers](https://docs.copilotkit.ai/mcp-servers)
**#4 The agent run finished with nothing rendered (9s in): no assistant message or UI…**
- **Result:** the CI recording failed on 2026-12-07 (run 47831805296); previously ✅, set ❌ by the owner.

### [Components and surfaces](https://docs.copilotkit.ai/generative-ui/components)
**#5 The agent run fails before any reply (the BuiltInAgent `render_ui` tool schema is rejected), so nothing renders.**
- **Result:** the CI recording failed on 2026-12-07 (run 47831805296); previously ✅, set ❌ by the owner.

### [Standard catalog](https://docs.copilotkit.ai/generative-ui/components/standard-catalog)
**#6 The agent run fails before any reply (the BuiltInAgent `render_ui` tool schema is rejected), so nothing renders.**
- **Result:** the CI recording failed on 2026-12-07 (run 47831805296); previously ✅, set ❌ by the owner.

### [Adopt from A2UI](https://docs.copilotkit.ai/generative-ui/components/from-a2ui)
**#7 The agent run fails before any reply (the BuiltInAgent `render_ui` tool schema is rejected), so nothing renders.**
- **Result:** the CI recording failed on 2026-12-07 (run 47831805296); previously ✅, set ❌ by the owner.

### [State and actions](https://docs.copilotkit.ai/generative-ui/components/state-and-actions)
**#8 Nothing rendered: no generative-UI component after the run finished (reply: "")…**
- **Result:** the CI recording failed on 2026-12-07 (run 47831805296); previously ✅, set ❌ by the owner.

### [Transports](https://docs.copilotkit.ai/generative-ui/components/transports)
**#9 The agent run fails before any reply (the BuiltInAgent `render_ui` tool schema is rejected), so nothing renders.**
- **Result:** the CI recording failed on 2026-12-07 (run 47831805296); previously ✅, set ❌ by the owner.

### [Catalogs](https://docs.copilotkit.ai/generative-ui/components/catalogs)
**#10 The agent run fails before any reply (the BuiltInAgent `render_ui` tool schema is rejected), so nothing renders.**
- **Result:** the CI recording failed on 2026-12-07 (run 47831805296); previously ✅, set ❌ by the owner.

### [Dynamic Schema A2UI](https://docs.copilotkit.ai/generative-ui/a2ui/dynamic-schema)
**#11 Generated components failed to render: A2UI render error: Cannot read properties…**
- **Result:** the CI recording failed on 2026-12-07 (run 47831805296); previously ✅, set ❌ by the owner.

## Minor notes

- Next.js dev "N Issues" badge hidden with `devIndicators: false` (HARNESS, QA-RULES §1).

- [Prebuilt Components](https://docs.copilotkit.ai/prebuilt-components) now redirects to `prebuilt-components/chat` (2026-12-02), so that entry is retired (`reachable: none`) and covered by CopilotChat; harness code kept.

## Build-only

- Sample type errors kept verbatim (Slots implicit `any` / `data-testid`, `useDefaultRenderTool` `args`, `msg.content` as a React child, Programmatic Control tool-message lookup); `next.config.ts` sets `ignoreBuildErrors`.
