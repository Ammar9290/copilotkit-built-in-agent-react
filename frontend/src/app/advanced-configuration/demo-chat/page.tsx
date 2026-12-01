"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

/**
 * Harness glue: one chat, every runnable sample on the page selectable.
 *
 * Each sample is its own agent (`copilotkit/capabilities/advanced-configuration.ts`).
 * For the Overridable properties sample, the overrides go out exactly as the
 * page shows: as `properties` on a `CopilotKitProvider`, which the runtime
 * hands the agent as `forwardedProps`. The first preset is the page's own
 * `{ model: "anthropic:claude-sonnet-4-6" }`; the last is a property NOT on
 * the whitelist, which the agent should ignore.
 *
 * Provider + chat are keyed by sample + preset, so every switch is a fresh
 * thread.
 */

const SAMPLES = [
  { id: "adv-system-prompt", label: "System prompt (Acme Corp)" },
  { id: "adv-overridable", label: "Overridable properties" },
  { id: "adv-generation", label: "Generation parameters" },
  { id: "adv-provider-openai", label: "providerOptions · OpenAI reasoningEffort" },
  { id: "adv-provider-anthropic", label: "providerOptions · Anthropic adaptive thinking" },
  { id: "adv-tool-choice", label: "Tool choice (auto)" },
  { id: "adv-message-forwarding", label: "Message forwarding" },
  { id: "adv-url-download", label: "URL attachments (urlDownload)" },
] as const;

const PRESETS: { id: string; label: string; properties: Record<string, unknown> }[] = [
  {
    id: "page",
    label: "As published: model → anthropic:claude-sonnet-4-6",
    properties: { model: "anthropic:claude-sonnet-4-6" },
  },
  { id: "none", label: "No overrides", properties: {} },
  {
    id: "prompt",
    label: "prompt (whitelisted)",
    properties: {
      prompt:
        "You are a pirate quartermaster. Answer in one short sentence, in pirate dialect.",
    },
  },
  { id: "temperature", label: "temperature (whitelisted)", properties: { temperature: 0.1 } },
  {
    id: "maxOutputTokens",
    label: "maxOutputTokens: 12 (NOT whitelisted)",
    properties: { maxOutputTokens: 12 },
  },
];

export default function Page() {
  const [sample, setSample] = useState<(typeof SAMPLES)[number]>(SAMPLES[0]);
  const [preset, setPreset] = useState(PRESETS[0]);
  const overridable = sample.id === "adv-overridable";
  const properties = overridable ? preset.properties : {};

  return (
    <DemoFrame
      parentPath="/advanced-configuration"
      subtitle={`${sample.id}${overridable ? ` · properties=${JSON.stringify(properties)}` : ""}`}
    >
      <div className="flex h-full flex-col">
        <div className="shrink-0 space-y-2 border-b border-slate-200 p-3 dark:border-slate-800">
          <label className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            Sample
            <select
              data-testid="sample-select"
              value={sample.id}
              onChange={(e) =>
                setSample(SAMPLES.find((s) => s.id === e.target.value) ?? SAMPLES[0])
              }
              className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-600 dark:bg-slate-900"
            >
              {SAMPLES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>

          {overridable && (
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  data-testid={`preset-${p.id}`}
                  onClick={() => setPreset(p)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                    preset.id === p.id
                      ? "border-[var(--accent)] text-[var(--accent)]"
                      : "border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="min-h-0 flex-1">
          <CopilotKitProvider
            key={`${sample.id}:${overridable ? preset.id : ""}`}
            runtimeUrl="/api/copilotkit"
            properties={properties}
          >
            <CopilotChat
              agentId={sample.id}
              labels={{
                welcomeMessageText: overridable
                  ? "Pick a preset, then ask: Which model are you, and what is your role? Answer in one sentence."
                  : "Ask: Do you sell replacement widgets?",
              }}
            />
          </CopilotKitProvider>
        </div>
      </div>
    </DemoFrame>
  );
}
