"use client";

import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

import { Chat, ClassStringChat, PlainTextChat } from "../_demo/snippets";

/** Harness shell: one tab per `markdownRenderer` override, one chat mounted at a time. */
const TABS = [
  { id: "tags", label: "components map (a, h2)", render: () => <Chat /> },
  { id: "class", label: 'class string "text-sm leading-7"', render: () => <ClassStringChat /> },
  { id: "plain", label: "PlainText replacement", render: () => <PlainTextChat /> },
] as const;

export default function Page() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("tags");
  const active = TABS.find((t) => t.id === tab)!;

  return (
    <DemoFrame parentPath="/custom-look-and-feel/markdown" subtitle={`markdownRenderer · ${active.label}`}>
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 flex-wrap gap-2 border-b border-slate-200 p-2 dark:border-slate-800">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              data-testid={`tab-markdown-${t.id}`}
              onClick={() => setTab(t.id)}
              className={`rounded-md border px-3 py-1 text-xs font-medium ${
                tab === t.id
                  ? "border-[var(--accent)] text-[var(--accent)]"
                  : "border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div key={tab} className="min-h-0 flex-1">
          {active.render()}
        </div>
      </div>
    </DemoFrame>
  );
}
