"use client";

import {
  CopilotChat,
  CopilotKit,
  useComponent,
} from "@copilotkit/react-core/v2";
import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

import { BarChart, barChartPropsSchema } from "../_demo/gen-ui-tool-based/bar-chart";
import ControlledGenUiDemo from "../_demo/gen-ui-tool-based/page";

/**
 * Three backends for the same `useComponent` registration.
 *
 * - **Code tab** — the page's embedded demo (`_demo/gen-ui-tool-based`,
 *   unchanged) against the Code tab's backend: the showcase TanStack factory
 *   with `GEN_UI_TOOL_BASED_PROMPT`, agent id `gen-ui-tool-based`.
 * - **Prose: config** / **Prose: factory** — harness-authored chat (below) with
 *   the page's `render_bar_chart` registration, pointed at the two backend
 *   snippets in the page's prose (`copilotkit/genui-main/tool-based-prose.ts`).
 */

type Mode = "code-tab" | "config" | "factory";

const MODES: { id: Mode; label: string }[] = [
  { id: "code-tab", label: "Code tab demo" },
  { id: "config", label: "Prose: config mode" },
  { id: "factory", label: "Prose: factory mode" },
];

// Harness-authored: the prose shows only the hook call, so this mirrors the
// demo's `Chat` with the agent id swapped and only the bar chart registered.
function ProseChat({ agentId }: { agentId: string }) {
  useComponent({
    name: "render_bar_chart",
    description: "Display a bar chart with labeled numeric values.",
    parameters: barChartPropsSchema,
    render: BarChart,
  });

  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-full w-full max-w-4xl">
        <CopilotChat agentId={agentId} className="h-full rounded-2xl" />
      </div>
    </div>
  );
}

export default function Page() {
  const [mode, setMode] = useState<Mode>("code-tab");
  const agentId =
    mode === "config" ? "gen-ui-tool-based-config" : "gen-ui-tool-based-factory";

  return (
    <DemoFrame
      parentPath="/generative-ui/tool-based"
      subtitle={`useComponent · render_bar_chart / render_pie_chart · ${mode}`}
    >
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 gap-2 border-b border-slate-200 p-2 dark:border-slate-800">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              data-testid={`mode-${m.id}`}
              onClick={() => setMode(m.id)}
              className={`rounded-md border px-3 py-1 text-xs font-medium ${
                mode === m.id
                  ? "border-[var(--accent)] text-[var(--accent)]"
                  : "border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div className="min-h-0 flex-1 [&_.h-screen]:h-full">
          {mode === "code-tab" ? (
            <ControlledGenUiDemo />
          ) : (
            <CopilotKit key={agentId} runtimeUrl="/api/copilotkit" agent={agentId}>
              <ProseChat agentId={agentId} />
            </CopilotKit>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}
