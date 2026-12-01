/**
 * Factory mode › Quick Start › AI SDK tab, as published, minus the runtime and
 * handler half (this agent is served by the shared /api/copilotkit runtime
 * under the id `factory-aisdk`). The only edit is `export` on `agent`.
 */
import {
  BuiltInAgent,
  convertMessagesToVercelAISDKMessages,
} from "@copilotkit/runtime/v2";
import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";

export const agent = new BuiltInAgent({
  type: "aisdk",
  factory: ({ input, abortSignal }) =>
    streamText({
      model: openai("gpt-6-luna"),
      messages: convertMessagesToVercelAISDKMessages(input.messages),
      abortSignal,
    }),
});
