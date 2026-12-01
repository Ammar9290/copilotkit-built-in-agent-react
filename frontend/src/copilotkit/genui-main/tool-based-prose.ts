import "server-only";

/**
 * The three backend snippets in the Components as Tools page's prose (not its
 * Code tab), published as fragments of `app/api/copilotkit/prompts.ts`,
 * `[[...slug]]/route.ts` and `factory.ts`. Copied verbatim and collected in one
 * file. Exported names are the harness's, so the two agents can be registered
 * beside the Code-tab agent:
 *   - `gen-ui-tool-based-config`  — config mode (prompt + model)
 *   - `gen-ui-tool-based-factory` — AI SDK factory mode (forwards input.tools)
 */

//#region prompts
export const SYSTEM_PROMPT = `You are a data visualization assistant.

When the user asks for a chart, call \`render_bar_chart\` with a concise
title and a \`data\` array of \`{label, value}\` items.

If the user names a subject but supplies no numbers, invent plausible
sample values and render the chart on the first turn. Never reply with a
clarifying question asking for the data.`;
//#endregion

//#region config-mode
import { BuiltInAgent } from "@copilotkit/runtime/v2";

const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  prompt: SYSTEM_PROMPT,
});
//#endregion

//#region factory-mode
import {
  convertMessagesToVercelAISDKMessages,
  convertToolsToVercelAITools,
} from "@copilotkit/runtime/v2";
import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";

const agent = new BuiltInAgent({
  type: "aisdk",
  factory: ({ input, abortSignal }) =>
    streamText({
      model: openai("gpt-6-luna"),
      messages: convertMessagesToVercelAISDKMessages(input.messages),
      tools: convertToolsToVercelAITools(input.tools),
      abortSignal,
    }),
});
//#endregion

export { builtInAgent as configModeAgent, agent as factoryModeAgent };
