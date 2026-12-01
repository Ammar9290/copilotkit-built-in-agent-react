"use client";

import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

import { ThreadsProvider } from "../../prebuilt-components/copilot-threads-drawer/_demo/threads-provider";
import { ExtendedApp } from "../_demo/extended";
import { App } from "../_demo/published";

type View = "extended" | "published";

/**
 * Two views over the same Threads runtime (/api/copilotkit-threads, wrapped in
 * the harness `ThreadsProvider` because the page prints no provider):
 *
 *   - Extended: every step on the page in one usable layout (default).
 *   - As published: the page's ThreadSidebar + App exactly as printed.
 */
export default function Page() {
  const [view, setView] = useState<View>("extended");

  return (
    <DemoFrame
      parentPath="/headless-threads"
      subtitle="agent: default · useThreads + threadId handoff"
    >
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 gap-2 border-b border-slate-200 p-3 dark:border-slate-800">
          {(
            [
              ["extended", "Extended (all steps)"],
              ["published", "As published"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              data-testid={`view-${id}`}
              onClick={() => setView(id)}
              className={`rounded-md border px-3 py-1.5 text-sm font-medium ${
                view === id
                  ? "border-[var(--accent)] text-[var(--accent)]"
                  : "border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="min-h-0 flex-1 overflow-auto">
          <ThreadsProvider>
            {view === "extended" ? <ExtendedApp /> : <App />}
          </ThreadsProvider>
        </div>
      </div>
    </DemoFrame>
  );
}
