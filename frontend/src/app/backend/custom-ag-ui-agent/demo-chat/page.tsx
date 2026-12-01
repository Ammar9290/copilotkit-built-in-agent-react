"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { useState } from "react";

import { RawEventLog } from "@/app/backend/_components/raw-event-log";
import { DemoFrame } from "@/components/demo-frame";

/**
 * Write your own AG-UI agent: the frontend is the Quickstart's (a provider and
 * a chat), pointed at this page's runtime, which registers:
 *
 * - `default` — the page's EchoAgent (no model, no key);
 * - `support` — the page's SupportAgent with its `clone` override;
 * - `support-no-clone` — the same agent without the override (harness), to
 *   reproduce the page's documented failure.
 */
const RUNTIME = "/api/copilotkit-custom-ag-ui-agent";

const AGENTS = [
  { id: "default", label: "EchoAgent (default)" },
  { id: "support", label: "SupportAgent — clone override" },
  { id: "support-no-clone", label: "SupportAgent — clone missing" },
];

export default function Page() {
  const [agentId, setAgentId] = useState("default");

  return (
    <DemoFrame parentPath="/backend/custom-ag-ui-agent" subtitle={`${RUNTIME} · ${agentId}`}>
      <CopilotKit runtimeUrl={RUNTIME}>
        <div className="flex h-full flex-col">
          <div className="flex shrink-0 flex-wrap gap-2 border-b border-slate-200 p-2 dark:border-slate-800">
            {AGENTS.map((a) => (
              <button
                key={a.id}
                type="button"
                data-agent={a.id}
                onClick={() => setAgentId(a.id)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                  a.id === agentId
                    ? "border-[var(--accent)] text-[var(--accent)]"
                    : "border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300"
                }`}
              >
                {a.label}
              </button>
            ))}
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-2">
            <div className="min-h-0 border-b border-slate-200 lg:border-b-0 lg:border-r dark:border-slate-800">
              <CopilotChat
                key={agentId}
                agentId={agentId}
                labels={{ welcomeMessageText: `Talking to ${agentId}. Try: hello` }}
              />
            </div>
            <RawEventLog key={agentId} agentId={agentId} />
          </div>
        </div>
      </CopilotKit>
    </DemoFrame>
  );
}
