"use client";

import { useState, type ReactNode } from "react";

/**
 * Harness chrome — NOT from the docs.
 *
 * Several Components and surfaces pages publish more than one provider config
 * (a catalog per section, a theme, a transport). A variant is one of them.
 * Picking a variant remounts its subtree under a new `key`, so its provider,
 * chat, surfaces and catalog all start clean.
 *
 * Each variant renders its own doc-code provider (`render`), so this file
 * never touches a CopilotKit config itself.
 */

export { GENUI_RUNTIME_URL } from "./runtime-url";

export interface Variant {
  id: string;
  label: string;
  /** One line on what this variant shows, above the demo. */
  note?: ReactNode;
  render: () => ReactNode;
}

export function VariantDemo({ variants }: { variants: Variant[] }) {
  const [currentId, setCurrentId] = useState(variants[0].id);
  const current = variants.find((v) => v.id === currentId) ?? variants[0];

  return (
    <div className="flex h-full flex-col">
      {variants.length > 1 && (
        <div
          role="tablist"
          className="flex shrink-0 flex-wrap gap-2 border-b border-slate-200 p-2 dark:border-slate-800"
        >
          {variants.map((v) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={current.id === v.id}
              data-variant={v.id}
              onClick={() => setCurrentId(v.id)}
              className={`rounded-md border px-3 py-1 text-xs font-medium ${
                current.id === v.id
                  ? "border-[var(--accent)] text-[var(--accent)]"
                  : "border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      )}
      {current.note && (
        <p className="shrink-0 border-b border-slate-200 px-3 py-1.5 text-xs text-slate-500 dark:border-slate-800">
          {current.note}
        </p>
      )}
      <div key={current.id} className="min-h-0 flex-1">
        {current.render()}
      </div>
    </div>
  );
}

/**
 * Harness layout — NOT from the docs: page content on the left, a chat on the
 * right. Used by demos whose doc code puts generated UI outside the chat.
 */
export function PageWithChat({ page, chat }: { page: ReactNode; chat: ReactNode }) {
  return (
    <div className="flex h-full">
      <div className="min-w-0 flex-1 overflow-y-auto p-4">{page}</div>
      <div className="min-h-0 w-[30rem] shrink-0 border-l border-slate-200 dark:border-slate-800">
        {chat}
      </div>
    </div>
  );
}
