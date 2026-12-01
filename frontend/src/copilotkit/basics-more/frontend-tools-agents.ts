import "server-only";

import {
  BuiltInAgent,
  convertMessagesToVercelAISDKMessages,
  convertToolsToVercelAITools,
} from "@copilotkit/runtime/v2";
import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";

import { SYSTEM_PROMPT } from "./prompts";

/**
 * The two agent shapes on the Frontend Tools page, both verbatim.
 *
 * Config mode backs the page's embedded demo (`frontend_tools`). Factory mode
 * backs the harness's extra async demo (`frontend-tools-async`), so the
 * "read the tools off `input`" path is exercised by a real run too.
 */

//#region config-mode
const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  prompt: SYSTEM_PROMPT,
});
//#endregion

//#region factory-mode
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

export const frontendToolsAgent = builtInAgent;
export const frontendToolsFactoryAgent = agent;
