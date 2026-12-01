import "server-only";

import type { AbstractAgent } from "@ag-ui/client";

import { GEN_UI_TOOL_BASED_PROMPT } from "@/copilotkit/genui-main/factory/demo-prompts";
import { createBuiltInAgent } from "@/copilotkit/genui-main/factory/tanstack-factory";
import {
  configModeAgent,
  factoryModeAgent,
} from "@/copilotkit/genui-main/tool-based-prose";

/**
 * Agents on the SHARED runtime (/api/copilotkit) for: Generative UI overview, Controlled, A2UI/JSON Render/Hashbrown, Open-ended.
 * Keys are agent ids. Merged into copilotkit/agents.ts — edit only this file.
 *
 * The four showcase ids mirror the Code tab's `src/app/api/copilotkit/route.ts`
 * entries for the demos these pages embed (same factory, same prompt). The A2UI,
 * JSON Render, Hashbrown, MCP Apps and Open Generative UI demos use their own
 * dedicated runtimes under `app/api/copilotkit-*`, as the docs publish them.
 */
export const agents: Record<string, AbstractAgent> = {
  // Components as Tools — Code-tab backend
  "gen-ui-tool-based": createBuiltInAgent({
    systemPrompt: GEN_UI_TOOL_BASED_PROMPT,
  }),
  // Components as Tools — the page prose's config-mode and factory-mode agents
  "gen-ui-tool-based-config": configModeAgent,
  "gen-ui-tool-based-factory": factoryModeAgent,
  // Tool Call Rendering — Code-tab backend
  "tool-rendering": createBuiltInAgent(),
  "tool-rendering-default-catchall": createBuiltInAgent(),
  "tool-rendering-custom-catchall": createBuiltInAgent(),
};
