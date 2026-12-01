"use client";

import {
  CopilotChat,
  CopilotKit,
  useAgentContext,
  useFrontendTool,
} from "@copilotkit/react-core/v2";
import { useState } from "react";
import { z } from "zod";

import { RawEventLog } from "@/app/backend/_components/raw-event-log";
import { DemoFrame } from "@/components/demo-frame";

/**
 * Factory mode: one shared-runtime agent per sample on the page, picked from
 * the list. The chat and the raw event log follow the selection.
 *
 * The provider is the page's forwardedProps sample, verbatim:
 * `<CopilotKit properties={{ model, temperature }}>` — every agent receives
 * those as `input.forwardedProps`; only `factory-aisdk-props` reads them.
 *
 * Harness additions, so the "With Tools" and "Context" samples have input to
 * convert: one frontend tool (`get_local_time`) and one context entry.
 */

const AGENTS: { id: string; label: string; note: string }[] = [
  { id: "factory-aisdk", label: "Quick Start · AI SDK", note: "streamText over @ai-sdk/openai" },
  { id: "factory-tanstack", label: "Quick Start · TanStack AI", note: "chat() over @tanstack/ai-openai" },
  { id: "factory-custom", label: "Quick Start · Custom", note: "fetches the doc's placeholder URL — expected to fail with RUN_ERROR" },
  { id: "factory-aisdk-tools", label: "With Tools · AI SDK", note: "converts the frontend's get_local_time" },
  { id: "factory-tanstack-tools", label: "With Tools · TanStack AI", note: "server getWeather + frontend tools" },
  { id: "factory-custom-tools", label: "With Tools · Custom", note: "scripted tool call, no model, no key" },
  { id: "factory-aisdk-reasoning", label: "With Reasoning · AI SDK", note: "Anthropic claude-sonnet-4-6 — needs ANTHROPIC_API_KEY" },
  { id: "factory-aisdk-context", label: "Context & State · AI SDK", note: "system prompt built from input.context" },
  { id: "factory-tanstack-context", label: "Context & State · TanStack AI", note: "convertInputToTanStackAI folds context in" },
  { id: "factory-aisdk-props", label: "forwardedProps · AI SDK", note: "reads model + bounded temperature" },
];

function HarnessInputs() {
  // HARNESS: something for the "With Tools" factories to convert.
  useFrontendTool({
    name: "get_local_time",
    description: "Returns the user's current local time.",
    parameters: z.object({}),
    handler: async () => new Date().toLocaleTimeString(),
  });
  // HARNESS: something for the "Context" factories to fold into the prompt.
  useAgentContext({
    description: "The signed-in user",
    value: { name: "Ada Lovelace", plan: "Pro", favoriteColor: "teal" },
  });
  return null;
}

export default function Page() {
  const [agentId, setAgentId] = useState(AGENTS[0].id);
  const current = AGENTS.find((a) => a.id === agentId)!;

  return (
    <DemoFrame parentPath="/backend/custom-agent" subtitle={`agent ${agentId}`}>
      <CopilotKit
        runtimeUrl="/api/copilotkit"
        properties={{ model: "openai/gpt-6-luna", temperature: 0.3 }}
      >
        <HarnessInputs />
        <div className="grid h-full grid-cols-1 lg:grid-cols-[16rem_1fr_1fr]">
          <nav className="min-h-0 overflow-y-auto border-b border-slate-200 p-2 lg:border-b-0 lg:border-r dark:border-slate-800">
            {AGENTS.map((a) => (
              <button
                key={a.id}
                type="button"
                data-agent={a.id}
                onClick={() => setAgentId(a.id)}
                className={`mb-1 block w-full rounded-md px-2 py-1.5 text-left text-xs ${
                  a.id === agentId
                    ? "bg-slate-100 font-semibold text-[var(--accent)] dark:bg-slate-800"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                {a.label}
                <span className="block font-normal text-slate-500">{a.note}</span>
              </button>
            ))}
          </nav>
          <div className="min-h-0 border-b border-slate-200 lg:border-b-0 lg:border-r dark:border-slate-800">
            <CopilotChat
              key={agentId}
              agentId={agentId}
              labels={{ welcomeMessageText: `${current.label} — ${current.note}` }}
            />
          </div>
          <div className="min-h-0">
            <RawEventLog key={agentId} agentId={agentId} />
          </div>
        </div>
      </CopilotKit>
    </DemoFrame>
  );
}
