"use client";

import { CopilotKit, CopilotSidebar, useAgent } from "@copilotkit/react-core/v2";
import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

import PublishedPage from "../_doc/app/page";
import { Canvas } from "../_doc/components/Canvas";

/**
 * Two views of the page.
 *
 * - "As published" mounts the page's `app/page.tsx` unchanged.
 * - "With write-back" is the same composition plus the page's `toggleItem`
 *   fragment wired to one button per item (harness scaffolding, below).
 *
 * Both talk to the runtime's `default` agent, as the page's Canvas does.
 */
type View = "published" | "write-back";

/**
 * Harness scaffolding around the page's "Writing back from the main view"
 * fragment, which is published bare — `agent` assumed in scope and nothing
 * calling it. The function body is the page's.
 */
function CanvasWriteBack() {
  const { agent } = useAgent();

  //#region toggle-item
  function toggleItem(id: string) {
    agent.setState({
      ...agent.state,
      items: (agent.state?.items ?? []).map((it) =>
        it.id === id ? { ...it, done: !it.done } : it,
      ),
    });
  }
  //#endregion

  const items = (agent.state?.items ?? []) as {
    id: string;
    label: string;
    done: boolean;
  }[];

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
      <span className="text-xs text-slate-500">Toggle from the main view:</span>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          data-testid={`toggle-${item.id}`}
          onClick={() => toggleItem(item.id)}
          className="rounded-md border border-slate-300 px-2 py-1 text-xs dark:border-slate-600"
        >
          {item.done ? "☑" : "☐"} {item.label}
        </button>
      ))}
    </div>
  );
}

export default function Page() {
  const [view, setView] = useState<View>("published");

  return (
    <DemoFrame
      parentPath="/shared-state/rendering-in-app"
      subtitle="useAgent · agent.state in a canvas"
    >
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 gap-2 border-b border-slate-200 p-2 dark:border-slate-800">
          {(["published", "write-back"] as View[]).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={`rounded-md border px-3 py-1 text-xs font-medium ${
                view === v
                  ? "border-[var(--accent)] text-[var(--accent)]"
                  : "border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300"
              }`}
            >
              {v === "published" ? "As published" : "With write-back"}
            </button>
          ))}
        </div>
        {/* The page ships no CSS for .canvas; these arbitrary variants only make it legible. */}
        <div className="min-h-0 flex-1 overflow-auto p-6 [&_.canvas_h1]:text-xl [&_.canvas_h1]:font-semibold [&_.canvas_li[data-done=true]]:line-through [&_.canvas_ul]:mt-3 [&_.canvas_ul]:list-disc [&_.canvas_ul]:pl-6">
          {view === "published" ? (
            <PublishedPage />
          ) : (
            <CopilotKit runtimeUrl="/api/copilotkit">
              <div className="app-shell">
                <Canvas />
                <CanvasWriteBack />
                <CopilotSidebar />
              </div>
            </CopilotKit>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}
