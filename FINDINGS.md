# Findings: CopilotKit docs, Built-in Agent + React

Open doc defects for https://docs.copilotkit.ai/quickstart (React, no agent backend, so the agent is CopilotKit's `BuiltInAgent`; pages at the docs site root), found by following each page verbatim in this harness. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/react-core` / `@copilotkit/runtime` / `@copilotkit/core` ^1.90.2, `@ag-ui/client` ^1.0.5, `next` 16.3.0, `react` 19.2.8 · `BuiltInAgent`, model `openai:gpt-6-luna` · Node, npm · Microsoft Windows 11 Pro · docs snapshot in `doc-snapshot/` (2026-10-30). CI installs npm `latest` CopilotKit / AG-UI each run.

## Dev blockers (seen with `npm run dev` and normal use of the page)

### [Pausing the Agent for Input](https://docs.copilotkit.ai/human-in-the-loop/useInterrupt) · [Headless Interrupts](https://docs.copilotkit.ai/human-in-the-loop/headless)
**#1 No documented BuiltInAgent setup emits an interrupt, so both interrupt UIs stay idle.**
- **Doc:** `useInterrupt` (gen-ui-interrupt demo) and the headless interrupt sample resolve a pending agent interrupt; the page itself says interrupts are temporarily unavailable on the built-in agent.
- **Result:** both demos mount verbatim, but nothing on this backend emits an AG-UI interrupt, so the picker / app surface stays on its empty state (source harness evidence).

## Minor notes

- Next.js dev "N Issues" badge hidden with `devIndicators: false` (HARNESS, QA-RULES §1).

- [Prebuilt Components](https://docs.copilotkit.ai/prebuilt-components) now redirects to `prebuilt-components/chat` (2026-12-02), so that entry is retired (`reachable: none`) and covered by CopilotChat; harness code kept.

## Build-only

- Sample type errors kept verbatim (Slots implicit `any` / `data-testid`, `useDefaultRenderTool` `args`, `msg.content` as a React child, Programmatic Control tool-message lookup); `next.config.ts` sets `ignoreBuildErrors`.
