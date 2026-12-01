"use client";

import { useEffect, useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

import {
  Base64Upload,
  Configured,
  QuickStart,
  toast,
  type ToastEntry,
  UploadErrors,
} from "../_demo/snippets";

/** Harness shell: one tab per `attachments` sample; all share agent `my-agent`. */
const TABS = [
  { id: "quick", label: "Quick start", render: () => <QuickStart /> },
  { id: "config", label: "accept + maxSize", render: () => <Configured /> },
  { id: "base64", label: "onUpload (base64)", render: () => <Base64Upload /> },
  { id: "errors", label: "onUploadFailed + onError", render: () => <UploadErrors /> },
] as const;

export default function Page() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("quick");
  const [toasts, setToasts] = useState<ToastEntry[]>([]);
  const active = TABS.find((t) => t.id === tab)!;

  useEffect(() => toast.subscribe((t) => setToasts((prev) => [t, ...prev].slice(0, 5))), []);

  return (
    <DemoFrame parentPath="/multimodal-attachments" subtitle={`attachments · ${active.label}`}>
      <div className="relative flex h-full flex-col">
        <div className="flex shrink-0 flex-wrap gap-2 border-b border-slate-200 p-2 dark:border-slate-800">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              data-testid={`tab-attachments-${t.id}`}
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

        {toasts.length > 0 && (
          <div className="pointer-events-none absolute right-4 top-14 z-50 space-y-2">
            {toasts.map((t, i) => (
              <div
                key={`${t.at}-${i}`}
                data-testid="upload-failed-toast"
                className="rounded-md border border-rose-300 bg-rose-50 px-3 py-2 text-xs text-rose-900 shadow dark:border-rose-900 dark:bg-rose-950 dark:text-rose-100"
              >
                toast.error · {t.message}
              </div>
            ))}
          </div>
        )}
      </div>
    </DemoFrame>
  );
}
