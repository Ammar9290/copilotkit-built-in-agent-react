"use client";

import { HttpAgent } from "@ag-ui/client";
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

/**
 * Self-managed agents: the browser talks to an AG-UI endpoint directly, with
 * no CopilotKit runtime in between.
 *
 * The page's agents point at https://agents.example.com/support and
 * http://localhost:8000; both are replaced by the harness's AG-UI stand-in
 * (/api/ag-ui-echo-server — a bare SSE route, not a CopilotKit runtime). Its
 * reply starts with `[label]`, which is how the collision mode shows which
 * registration won.
 */
const ECHO = "/api/ag-ui-echo-server";

const supportAgent = new HttpAgent({
  url: `${ECHO}?label=selfManagedAgents support-agent`,
});

const myAgent = new HttpAgent({ url: `${ECHO}?label=agents__unsafe_dev_only my-agent` });

// Collision: the same key in both props. The page says selfManagedAgents wins.
const collidingSelfManaged = new HttpAgent({ url: `${ECHO}?label=selfManagedAgents won` });
const collidingDevOnly = new HttpAgent({ url: `${ECHO}?label=agents__unsafe_dev_only won` });

type Mode = "self-managed" | "dev-only" | "collision" | "with-runtime";

const MODES: { id: Mode; label: string }[] = [
  { id: "self-managed", label: "selfManagedAgents" },
  { id: "dev-only", label: "agents__unsafe_dev_only" },
  { id: "collision", label: "Key collision" },
  { id: "with-runtime", label: "Combined with runtimeUrl" },
];

export default function Page() {
  const [mode, setMode] = useState<Mode>("self-managed");

  return (
    <DemoFrame parentPath="/backend/self-managed-agents" subtitle={`${mode} · no runtime hop`}>
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 flex-wrap gap-2 border-b border-slate-200 p-2 dark:border-slate-800">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              data-mode={m.id}
              onClick={() => setMode(m.id)}
              className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                mode === m.id
                  ? "border-[var(--accent)] text-[var(--accent)]"
                  : "border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div className="min-h-0 flex-1">
          {mode === "self-managed" && (
            <CopilotKit key="sm" selfManagedAgents={{ "support-agent": supportAgent }}>
              <CopilotChat agentId="support-agent" labels={{ welcomeMessageText: "No runtimeUrl. This chat posts straight to the AG-UI endpoint." }} />
            </CopilotKit>
          )}
          {mode === "dev-only" && (
            <CopilotKit key="dev" agents__unsafe_dev_only={{ "my-agent": myAgent }}>
              <CopilotChat agentId="my-agent" labels={{ welcomeMessageText: "The local-development option: same shape, louder name." }} />
            </CopilotKit>
          )}
          {mode === "collision" && (
            <CopilotKit
              key="collision"
              agents__unsafe_dev_only={{ "my-agent": collidingDevOnly }}
              selfManagedAgents={{ "my-agent": collidingSelfManaged }}
            >
              <CopilotChat agentId="my-agent" labels={{ welcomeMessageText: "Both props register `my-agent`. The reply's [label] names the winner." }} />
            </CopilotKit>
          )}
          {mode === "with-runtime" && (
            <CopilotKit key="rt" runtimeUrl="/api/copilotkit" selfManagedAgents={{ "support-agent": supportAgent }}>
              <div className="grid h-full grid-cols-1 lg:grid-cols-2">
                <div className="min-h-0 border-b border-slate-200 lg:border-b-0 lg:border-r dark:border-slate-800">
                  <CopilotChat agentId="default" labels={{ welcomeMessageText: "default — discovered from the runtime." }} />
                </div>
                <div className="min-h-0">
                  <CopilotChat agentId="support-agent" labels={{ welcomeMessageText: "support-agent — self-managed, beside the runtime's agents." }} />
                </div>
              </div>
            </CopilotKit>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}
