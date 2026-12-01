/**
 * Factory mode › Examples › With Reasoning › AI SDK, verbatim (plus `export`).
 * Served as `factory-aisdk-reasoning`. Needs ANTHROPIC_API_KEY — the model is
 * Anthropic's, not OpenAI's. `@ai-sdk/anthropic` ships with the runtime.
 */
import { BuiltInAgent, convertMessagesToVercelAISDKMessages } from "@copilotkit/runtime/v2";
import { streamText } from "ai";
import { anthropic } from "@ai-sdk/anthropic";

export const agent = new BuiltInAgent({
  type: "aisdk",
  factory: ({ input, abortSignal }) =>
    streamText({
      model: anthropic("claude-sonnet-4-6"),
      providerOptions: {
        anthropic: {
          thinking: { type: "adaptive" },
          // `effort` replaces the fixed token budget used by the older
          // `{ type: "enabled", budgetTokens }` form.
          effort: "high",
        },
      },
      messages: convertMessagesToVercelAISDKMessages(input.messages),
      abortSignal,
    }),
});
