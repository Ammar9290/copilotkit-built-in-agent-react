"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { useState } from "react";

import { HttpProbe, type Probe } from "@/app/backend/_components/http-probe";
import { DemoFrame } from "@/components/demo-frame";

/**
 * Deploy to any runtime — the Next.js App Router adapter, live, since that is
 * what this app is. Three handlers from the page, each mounted on its own
 * path:
 *
 * - multi-route  `[...path]/route.ts`, four verbs;
 * - single-route POST only, JSON envelope;
 * - the Lifecycle Hooks sample (onRequest demands an Authorization header,
 *   onResponse stamps x-request-id).
 *
 * The provider is the page's "Connecting Your Frontend" sample — a
 * `runtimeUrl` and nothing else — so the transport is auto-detected for each.
 */

type Mode = "multi" | "single" | "hooks" | "hooks-no-auth";

const MODES: { id: Mode; label: string; url: string; headers?: Record<string, string> }[] = [
  { id: "multi", label: "Multi-route", url: "/api/copilotkit-adapter-multi" },
  { id: "single", label: "Single-route", url: "/api/copilotkit-adapter-single" },
  { id: "hooks", label: "Hooks · with Authorization", url: "/api/copilotkit-adapter-hooks", headers: { Authorization: "Bearer demo" } },
  { id: "hooks-no-auth", label: "Hooks · no header", url: "/api/copilotkit-adapter-hooks" },
];

function probesFor(mode: Mode): Probe[] {
  switch (mode) {
    case "multi":
      return [
        { label: "info", method: "GET", url: "/api/copilotkit-adapter-multi/info", expect: 200 },
        { label: "envelope (wrong mode)", method: "POST", url: "/api/copilotkit-adapter-multi", body: { method: "info" } },
      ];
    case "single":
      return [
        { label: "info envelope", method: "POST", url: "/api/copilotkit-adapter-single", body: { method: "info" }, expect: 200 },
        { label: "multi-route path (wrong mode)", method: "GET", url: "/api/copilotkit-adapter-single/info" },
      ];
    case "hooks":
      return [
        { label: "info with token — look for x-request-id", method: "GET", url: "/api/copilotkit-adapter-hooks/info", headers: { Authorization: "Bearer demo" }, expect: 200 },
      ];
    case "hooks-no-auth":
      return [
        { label: "info without token", method: "GET", url: "/api/copilotkit-adapter-hooks/info", expect: 401 },
      ];
  }
}

export default function Page() {
  const [mode, setMode] = useState<Mode>("multi");
  const [error, setError] = useState<string | null>(null);
  const current = MODES.find((m) => m.id === mode)!;

  return (
    <DemoFrame parentPath="/runtime-server-adapter" subtitle={`Next.js App Router · ${current.url}`}>
      <div className="grid h-full grid-cols-1 lg:grid-cols-2">
        <div className="flex min-h-0 flex-col border-b border-slate-200 lg:border-b-0 lg:border-r dark:border-slate-800">
          <div className="shrink-0 space-y-2 border-b border-slate-200 p-2 dark:border-slate-800">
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
              <p data-testid="adapter-error" className="rounded bg-rose-50 px-2 py-1 text-xs text-rose-800 dark:bg-rose-950 dark:text-rose-200">
                {error}
              </p>
            )}
          </div>
          <div className="min-h-0 flex-1">
            <CopilotKit
              key={mode}
              runtimeUrl={current.url}
              {...(current.headers ? { headers: current.headers } : {})}
              // `<CopilotKit onError>` is typed with the v1 CopilotErrorEvent
              // (no `code`), unlike `<CopilotKitProvider onError>`.
              onError={(e) => setError(`${e.type}: ${e.error?.message ?? String(e.error ?? "")}`)}
            >
              <CopilotChat labels={{ welcomeMessageText: `${current.label} handler at ${current.url}` }} />
            </CopilotKit>
          </div>
        </div>
        <div className="min-h-0 overflow-y-auto p-3">
          <HttpProbe key={mode} probes={probesFor(mode)} />
        </div>
      </div>
    </DemoFrame>
  );
}
