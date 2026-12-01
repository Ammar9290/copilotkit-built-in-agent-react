/**
 * Every specifier in the Model Selection page's tables, in the page's order,
 * with the env var the runtime reads for that provider when no `apiKey` is
 * passed. `agentId` marks the four rows the page also prints as a
 * `new BuiltInAgent({ model })` sample — those run on that sample's own agent
 * (`copilotkit/capabilities/model-selection.ts`). Every other row runs on
 * `model-selection`, which takes the specifier as an `overridableProperties`
 * override.
 *
 * Plain data, no secrets: safe on both server and client.
 */
//#region model-table
export const MODEL_TABLE = [
  {
    provider: "OpenAI",
    envVar: "OPENAI_API_KEY",
    models: [["GPT-6 Luna", "openai:gpt-6-luna", "model-openai"]],
  },
  {
    provider: "Anthropic",
    envVar: "ANTHROPIC_API_KEY",
    models: [
      ["Claude Opus 4.8", "anthropic:claude-opus-4-8", null],
      ["Claude Sonnet 4.6", "anthropic:claude-sonnet-4-6", "model-anthropic"],
      ["Claude Haiku 4.5", "anthropic:claude-haiku-4-5", null],
      ["Claude Sonnet 4.5", "anthropic:claude-sonnet-4-5", null],
    ],
  },
  {
    provider: "Google",
    envVar: "GOOGLE_API_KEY",
    models: [
      ["Gemini 3.8 Flash", "google:gemini-3.8-flash", "model-google"],
      ["Gemini 3.5 Flash", "google:gemini-3.5-flash", null],
      ["Gemini 3.5 Flash Lite", "google:gemini-3.5-flash-lite", null],
    ],
  },
  {
    provider: "MiniMax",
    envVar: "MINIMAX_API_KEY",
    models: [
      ["MiniMax M3", "minimax:MiniMax-M3", "model-minimax"],
      ["MiniMax M2.7", "minimax:MiniMax-M2.7", null],
    ],
  },
] as const satisfies readonly {
  provider: string;
  envVar: string;
  models: readonly (readonly [string, string, string | null])[];
}[];
//#endregion
