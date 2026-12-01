"use client";

import { HttpAgent } from "@ag-ui/client";
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { useState } from "react";

import { lastTurnOnly, TrimHistoryMiddleware } from "@/copilotkit/backend/trim-history";
import { DemoFrame } from "@/components/demo-frame";

/**
 * Message history: the same conversation sent through each trimming placement
 * on the page. Every agent here is the harness's MessageCountAgent, which
 * replies with exactly the messages it received — so the reply IS the test.
 *
 * - none: the default, full history forwarded;
 * - browser: the page's `messageFilter={(messages) => messages.slice(-1)}`;
 * - runtime: `message-count-trimmed` on the shared runtime, which has the
 *   page's TrimHistoryMiddleware attached server-side;
 * - self-managed: the page's "Trim an agent you construct yourself" sample —
 *   an HttpAgent with the middleware, passed through `selfManagedAgents`. Its
 *   URL is the harness's local AG-UI stand-in instead of agents.example.com.
 */

// "Trim an agent you construct yourself" — as published, except the URL.
const supportAgent = new HttpAgent({ url: "/api/ag-ui-echo-server?label=self-managed" });
supportAgent.use(new TrimHistoryMiddleware(lastTurnOnly));

type Mode = "none" | "browser" | "runtime" | "self-managed";

const MODES: { id: Mode; label: string }[] = [
  { id: "none", label: "No trimming" },
  { id: "browser", label: "messageFilter (browser)" },
  { id: "runtime", label: "TrimHistoryMiddleware (runtime)" },
  { id: "self-managed", label: "Middleware on a selfManagedAgent" },
];

function Chat({ agentId, hint }: { agentId: string; hint: string }) {
  return <CopilotChat agentId={agentId} labels={{ welcomeMessageText: hint }} />;
}

export default function Page() {
  const [mode, setMode] = useState<Mode>("none");

  return (
    <DemoFrame parentPath="/backend/message-history" subtitle={MODES.find((m) => m.id === mode)!.label}>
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
          {mode === "none" && (
            <CopilotKit key="none" runtimeUrl="/api/copilotkit">
              <Chat agentId="message-count" hint="Full history: the count grows by two every turn." />
            </CopilotKit>
          )}
          {mode === "browser" && (
            <CopilotKit
              key="browser"
              runtimeUrl="/api/copilotkit"
              messageFilter={(messages) => messages.slice(-1)}
            >
              <Chat agentId="message-count" hint="messageFilter: the agent should only ever receive 1 message." />
            </CopilotKit>
          )}
          {mode === "runtime" && (
            <CopilotKit key="runtime" runtimeUrl="/api/copilotkit">
              <Chat agentId="message-count-trimmed" hint="Runtime middleware: the agent receives the last turn only." />
            </CopilotKit>
          )}
          {mode === "self-managed" && (
            <CopilotKit key="self-managed" selfManagedAgents={{ "support-agent": supportAgent }}>
              <Chat agentId="support-agent" hint="Self-managed HttpAgent with the middleware: the HTTP body holds the last turn only." />
            </CopilotKit>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}
