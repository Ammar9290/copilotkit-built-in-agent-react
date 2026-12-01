import "server-only";

import { BuiltInAgent } from "@copilotkit/runtime/v2";

/**
 * Model Selection — the page's four per-provider samples, unchanged, each
 * under its own agent id (they all name their const `agent` on the page, so
 * each is renamed after its provider), plus one agent for the rest of the
 * tables.
 */

//#region openai
const openaiAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
});
//#endregion

//#region anthropic
const anthropicAgent = new BuiltInAgent({
  model: "anthropic:claude-sonnet-4-6",
});
//#endregion

//#region google
const googleAgent = new BuiltInAgent({
  model: "google:gemini-3.8-flash",
});
//#endregion

//#region minimax
const minimaxAgent = new BuiltInAgent({
  model: "minimax:MiniMax-M3",
});
//#endregion

//#region overridable
/**
 * Every other row of the tables. The page's closing callout names
 * `overridableProperties: ["model"]` as the way to let each request choose the
 * model; the demo sends the chosen specifier as the provider's `properties`,
 * which reach this agent as `forwardedProps.model`. Harness-assembled from the
 * callout's `new BuiltInAgent({ model: "openai:gpt-6-luna" })` plus that option.
 */
const overridableAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  overridableProperties: ["model"],
});
//#endregion

export const modelSelectionAgents = {
  "model-openai": openaiAgent,
  "model-anthropic": anthropicAgent,
  "model-google": googleAgent,
  "model-minimax": minimaxAgent,
  "model-selection": overridableAgent,
};
