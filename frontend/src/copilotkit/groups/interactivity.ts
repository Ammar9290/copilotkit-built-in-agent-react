import "server-only";

import type { AbstractAgent } from "@ag-ui/client";
import { BuiltInAgent } from "@copilotkit/runtime/v2";

import { SYSTEM_PROMPT } from "../interactivity/shared-state-prompt";

/**
 * Agents on the SHARED runtime (/api/copilotkit) for: Interactivity (Shared state, Human-in-the-loop, WebMCP).
 * Keys are agent ids. Merged into copilotkit/agents.ts — edit only this file.
 *
 * Keys are the showcase demo ids the pages' Code tabs use as
 * `<CopilotKit agent="…">`. The showcase backs every one of them with
 * `createBuiltInAgent()` from an unpublished TanStack factory driven by test
 * fixtures; none of that is on the doc pages, so each id here is a config-mode
 * BuiltInAgent instead.
 */

//#region shared-state-agent
/**
 * Shared State — the page's own backend sample, verbatim. `SYSTEM_PROMPT` is
 * referenced but never defined on the page; see the stand-in it is imported
 * from. No `maxSteps`, as published: the default is 1, so a turn that writes
 * state ends on that tool call.
 */
const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  prompt: SYSTEM_PROMPT,
});
//#endregion

//#region plain-agents
/**
 * Pages that publish no backend at all (Read-Only Context, HITL, useInterrupt,
 * Headless Interrupts): the Quickstart's agent config under each demo id. A
 * config-mode BuiltInAgent forwards frontend tools and `useAgentContext`
 * entries to the model by itself, which is everything those demos need.
 */
const quickstartAgent = () =>
  new BuiltInAgent({
    model: "openai:gpt-6-luna",
  });
//#endregion

export const agents: Record<string, AbstractAgent> = {
  "shared-state-read-write": builtInAgent,
  "readonly-state-agent-context": quickstartAgent(),
  "hitl-in-chat": quickstartAgent(),
  "gen-ui-interrupt": quickstartAgent(),
  "interrupt-headless": quickstartAgent(),
};
