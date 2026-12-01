"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { useMemo, useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

import { MODEL_TABLE } from "../_demo/model-table";

/**
 * Harness glue: a dropdown over every row of the page's tables, one chat.
 *
 * A row the page prints a sample for runs on that sample's agent with no
 * properties. Any other row runs on `model-selection`, with the specifier sent
 * as `properties={{ model }}` — the route the page's closing callout describes
 * (`overridableProperties: ["model"]`, received as `forwardedProps.model`).
 *
 * Its own provider, so the `model` property never reaches another route's
 * runs. The provider and chat are keyed by agent + specifier, so every switch
 * starts a fresh thread.
 */

const DEFAULT_SPECIFIER = "openai:gpt-6-luna";

export function ModelPicker({
  configured,
}: {
  /** env var name → whether it is set on the server. Never the value. */
  configured: Record<string, boolean>;
}) {
  const [specifier, setSpecifier] = useState<string>(DEFAULT_SPECIFIER);

  const group =
    MODEL_TABLE.find(({ models }) => models.some(([, s]) => s === specifier)) ??
    MODEL_TABLE[0];
  const row = group.models.find(([, s]) => s === specifier) ?? group.models[0];
  const [label, , sampleAgent] = row;
  const agentId = sampleAgent ?? "model-selection";
  const keySet = configured[group.envVar];
  const properties = useMemo(
    () => (sampleAgent ? {} : { model: specifier }),
    [sampleAgent, specifier],
  );

  return (
    <DemoFrame parentPath="/model-selection" subtitle={`${label} · ${specifier}`}>
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-200 p-3 dark:border-slate-800">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
            Model
            <select
              data-testid="model-select"
              value={specifier}
              onChange={(e) => setSpecifier(e.target.value)}
              className="rounded-md border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs dark:border-slate-600 dark:bg-slate-900"
            >
              {MODEL_TABLE.map(({ provider, envVar, models }) => (
                <optgroup
                  key={provider}
                  label={`${provider}${configured[envVar] ? "" : ` — ${envVar} not set`}`}
                >
                  {models.map(([name, s, sample]) => (
                    <option key={s} value={s}>
                      {name} · {s}
                      {sample ? " (page sample)" : ""}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-500">
            <span data-testid="model-agent-id">agentId={agentId}</span>
            <span>
              {sampleAgent
                ? "model set in the constructor"
                : `forwardedProps.model=${specifier}`}
            </span>
            <span
              className={
                keySet
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-amber-600 dark:text-amber-400"
              }
            >
              {group.envVar} {keySet ? "set" : "not set"}
            </span>
          </div>
        </div>

        <div className="min-h-0 flex-1">
          <CopilotKitProvider
            key={`${agentId}:${specifier}`}
            runtimeUrl="/api/copilotkit"
            properties={properties}
          >
            {keySet ? (
              <CopilotChat
                agentId={agentId}
                labels={{
                  welcomeMessageText: `Running on ${specifier}. Ask something, then switch models from the dropdown.`,
                }}
              />
            ) : (
              <div className="flex h-full items-center justify-center p-6 text-center">
                <p className="max-w-sm text-sm text-slate-500">
                  <code>{group.envVar}</code> is not set, so a run on{" "}
                  <code>{specifier}</code> would fail. Add it to{" "}
                  <code>frontend/.env.local</code> and restart the dev server.
                </p>
              </div>
            )}
          </CopilotKitProvider>
        </div>
      </div>
    </DemoFrame>
  );
}
