import "server-only";

import { SUBAGENTS_PROMPT } from "./lib/factory/demo-prompts";
import { createBuiltInAgent } from "./lib/factory/tanstack-factory";

/**
 * Sub-agents — the supervisor the demo talks to as `agent="subagents"`.
 *
 * The entry is the showcase runtime's line for this demo
 * (`showcase/integrations/built-in-agent/src/app/api/copilotkit/route.ts`),
 * served here by the shared `/api/copilotkit` route. The factory, its
 * sub-agent tools and the supervisor prompt are the showcase's files, copied
 * under `./lib/` with the same relative layout as `src/lib/` there.
 */
//#region subagents-agent
export const subagentsAgent = createBuiltInAgent({ systemPrompt: SUBAGENTS_PROMPT });
//#endregion
