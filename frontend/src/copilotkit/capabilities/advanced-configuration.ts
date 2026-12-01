import "server-only";

import { BuiltInAgent } from "@copilotkit/runtime/v2";

/**
 * Advanced Configuration — each runnable sample on the page, unchanged, under
 * its own agent id. Every sample on the page names its const `agent`; here each
 * is renamed after the option it shows.
 *
 * Not registered: the "Multi-step tool calling" sample, which passes
 * `tools: [searchDocs, createTicket]` — tools whose `execute` bodies call a
 * `search()` and a `db` the docs never define (see Server Tools). It is shown
 * on the route as code.
 */

//#region tool-choice
const toolChoiceAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  toolChoice: "auto",       // Let the model decide (default)
  // toolChoice: "required", // Force the model to call a tool
  // toolChoice: "none",     // Disable tool calling
  // toolChoice: { type: "tool", toolName: "searchDocs" }, // Force a specific tool
});
//#endregion

//#region system-prompt
const systemPromptAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  prompt: "You are a customer support agent for Acme Corp. Be concise and helpful. Always check the knowledge base before answering.",
});
//#endregion

//#region generation
const generationAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  temperature: 0.7,        // Creativity (0 = deterministic, 1+ = creative)
  topP: 0.9,               // Nucleus sampling
  topK: 40,                // Top-K sampling (provider-dependent)
  maxOutputTokens: 4096,   // Maximum tokens in the response
  presencePenalty: 0.1,    // Penalize repeated topics
  frequencyPenalty: 0.1,   // Penalize repeated tokens
  stopSequences: ["END"],  // Stop generation at these sequences
  seed: 42,                // Deterministic output (provider-dependent)
  maxRetries: 3,           // Retry on transient failures
});
//#endregion

//#region provider-openai
// OpenAI reasoning models (`gpt-6-luna`) with reasoning effort
const openaiReasoningAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  providerOptions: {
    openai: { reasoningEffort: "high" },
  },
});
//#endregion

//#region provider-anthropic
// Anthropic with adaptive thinking
const anthropicThinkingAgent = new BuiltInAgent({
  model: "anthropic:claude-sonnet-4-6",
  providerOptions: {
    anthropic: { thinking: { type: "adaptive" }, effort: "high" },
  },
});
//#endregion

//#region overridable
const overridableAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  temperature: 0.5,
  overridableProperties: ["model", "temperature", "prompt"],
});
//#endregion

//#region message-forwarding
const messageForwardingAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  forwardSystemMessages: true,    // Forward system-role messages
  forwardDeveloperMessages: true, // Forward developer-role messages (as system messages)
});
//#endregion

//#region url-download
const urlDownloadAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  urlDownload: {
    allowedHosts: ["cdn.example.com", "*.example-uploads.com"],
    maxBytes: 10 * 1024 * 1024,
  },
});
//#endregion

/** Keys are the agent ids the `/advanced-configuration` demo picks between. */
export const advancedConfigurationAgents = {
  "adv-tool-choice": toolChoiceAgent,
  "adv-system-prompt": systemPromptAgent,
  "adv-generation": generationAgent,
  "adv-provider-openai": openaiReasoningAgent,
  "adv-provider-anthropic": anthropicThinkingAgent,
  "adv-overridable": overridableAgent,
  "adv-message-forwarding": messageForwardingAgent,
  "adv-url-download": urlDownloadAgent,
};
