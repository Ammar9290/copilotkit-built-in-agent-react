"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { useState } from "react";

import { HttpProbe, type Probe } from "@/app/backend/_components/http-probe";
import { DemoFrame } from "@/components/demo-frame";

/**
 * Runtime HTTP endpoints, two ways:
 *
 * 1. "Provider and handler pairs": the same chat against the shared
 *    multi-route /api/copilotkit, with `useSingleEndpoint` omitted / true /
 *    false. The page says omitted and `false` work and `true` 404s at
 *    discovery. The provider is keyed on the choice so each one is a fresh
 *    discovery.
 * 2. The page's route tables and curl checks, run from the browser (harness
 *    probe panel).
 */

type Mode = "auto" | "single" | "rest";

const MODES: { id: Mode; label: string; prop: boolean | undefined }[] = [
  { id: "auto", label: "useSingleEndpoint omitted (auto)", prop: undefined },
  { id: "rest", label: "useSingleEndpoint={false} (rest)", prop: false },
  { id: "single", label: "useSingleEndpoint={true} (single) — mismatched", prop: true },
];

const RUN_INPUT = {
  threadId: "probe-fresh-thread",
  runId: "probe-run",
  messages: [],
  tools: [],
  context: [],
  state: {},
  forwardedProps: {},
};

const PROBES: Probe[] = [
  { label: "agent discovery", method: "GET", url: "/api/copilotkit/info", expect: 200 },
  { label: "Inspector metadata, not an Intelligence runtime", method: "GET", url: "/api/copilotkit/inspector-metadata", expect: 204 },
  { label: "thread list without identifyUser", method: "GET", url: "/api/copilotkit/threads", expect: 403 },
  { label: "clear threads without identifyUser", method: "POST", url: "/api/copilotkit/threads/clear", expect: 403 },
  { label: "messages of an unknown thread", method: "GET", url: "/api/copilotkit/threads/probe-fresh-thread/messages" },
  { label: "connect, unregistered agent id", method: "POST", url: "/api/copilotkit/agent/nope/connect", body: RUN_INPUT, expect: 404 },
  { label: "connect on a fresh thread (empty stream, not 404)", method: "POST", url: "/api/copilotkit/agent/default/connect", body: RUN_INPUT, expect: 200 },
  { label: "stop with a non-JSON body", method: "POST", url: "/api/copilotkit/agent/default/stop/probe-fresh-thread", rawBody: "not json", expect: 400 },
  { label: "stop with an unknown key", method: "POST", url: "/api/copilotkit/agent/default/stop/probe-fresh-thread", body: { foo: 1 }, expect: 400 },
  { label: "single-route envelope against a multi-route runtime", method: "POST", url: "/api/copilotkit", body: { method: "info" } },
  { label: "single-route envelope against a single-route runtime", method: "POST", url: "/api/copilotkit-adapter-single", body: { method: "info" }, expect: 200 },
];

export default function Page() {
  const [mode, setMode] = useState<Mode>("auto");
  const [error, setError] = useState<string | null>(null);
  const current = MODES.find((m) => m.id === mode)!;

  return (
    <DemoFrame parentPath="/backend/runtime-endpoints" subtitle={`/api/copilotkit · ${current.label}`}>
      <div className="grid h-full grid-cols-1 lg:grid-cols-2">
        <div className="flex min-h-0 flex-col border-b border-slate-200 lg:border-b-0 lg:border-r dark:border-slate-800">
          <div className="shrink-0 space-y-2 border-b border-slate-200 p-3 dark:border-slate-800">
            <div className="flex flex-wrap gap-2">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  data-mode={m.id}
                  onClick={() => {
                    setError(null);
                    setMode(m.id);
                  }}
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
            {error && (
              <p data-testid="transport-error" className="rounded bg-rose-50 px-2 py-1 text-xs text-rose-800 dark:bg-rose-950 dark:text-rose-200">
                {error}
              </p>
            )}
          </div>
          <div className="min-h-0 flex-1">
            <CopilotKitProvider
              key={mode}
              runtimeUrl="/api/copilotkit"
              {...(current.prop === undefined ? {} : { useSingleEndpoint: current.prop })}
              onError={(e) => setError(`${e.code}: ${e.error?.message ?? ""}`)}
            >
              <CopilotChat
                labels={{
                  welcomeMessageText:
                    "Omitted and false should chat normally. true should fail at discovery.",
                }}
              />
            </CopilotKitProvider>
          </div>
        </div>
        <div className="min-h-0 overflow-y-auto p-3">
          <HttpProbe probes={PROBES} />
        </div>
      </div>
    </DemoFrame>
  );
}
