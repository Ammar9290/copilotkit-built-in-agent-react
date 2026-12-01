"use client";

import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

import ReasoningCustomDemo from "./reasoning-custom/page";
import ReasoningDefaultDemo from "./reasoning-default/page";
import { RenderPropChat, SubSlotChat } from "./doc-snippets";

/**
 * Harness shell shared by Reasoning Messages and Reasoning: both pages embed
 * the showcase's `reasoning-default` and `reasoning-custom` demos. Each demo
 * mounts its own `<CopilotKit>`, so only one is mounted at a time (one
 * provider, one Inspector). The demos themselves are rendered unchanged.
 */
type Which = "default" | "custom" | "sub-slots" | "render-prop";

export function ReasoningTabs({
  parentPath,
  first,
  withDocSnippets = false,
}: {
  parentPath: string;
  /** Which demo the page shows first. */
  first: "default" | "custom";
  /** Also offer the page's inline sub-slot and render-prop samples. */
  withDocSnippets?: boolean;
}) {
  const [which, setWhich] = useState<Which>(first);
  const order: Which[] = [
    ...(first === "default" ? (["default", "custom"] as const) : (["custom", "default"] as const)),
    ...(withDocSnippets ? (["sub-slots", "render-prop"] as const) : []),
  ];
  const label = {
    default: "reasoning-default · built-in card",
    custom: "reasoning-custom · ReasoningBlock slot",
    "sub-slots": "doc sample · header + contentView",
    "render-prop": "doc sample · render-prop layout",
  } satisfies Record<Which, string>;

  return (
    <DemoFrame parentPath={parentPath} subtitle={label[which]}>
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 gap-2 border-b border-slate-200 p-2 dark:border-slate-800">
          {order.map((id) => (
            <button
              key={id}
              type="button"
              data-testid={`tab-reasoning-${id}`}
              onClick={() => setWhich(id)}
              className={`rounded-md border px-3 py-1 text-xs font-medium ${
                which === id
                  ? "border-[var(--accent)] text-[var(--accent)]"
                  : "border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300"
              }`}
            >
              {label[id]}
            </button>
          ))}
        </div>
        <div className="min-h-0 flex-1 [&_.h-screen]:h-full">
          {which === "default" && <ReasoningDefaultDemo />}
          {which === "custom" && <ReasoningCustomDemo />}
          {which === "sub-slots" && <SubSlotChat />}
          {which === "render-prop" && <RenderPropChat />}
        </div>
      </div>
    </DemoFrame>
  );
}
