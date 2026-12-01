"use client";

import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

import { ConfiguredDrawer } from "../_demo/configured-drawer";
import { ControlledChat } from "../_demo/controlled-chat";
import { HIDE_NEW_THREAD_CSS } from "../_demo/hide-new-thread";
import MainSample from "../_demo/main-sample";
import NewConversationSample from "../_demo/new-conversation";
import SidebarHostSample from "../_demo/sidebar-host";
import { ThreadsProvider } from "../_demo/threads-provider";

/**
 * Every Threads Drawer sample, one tab each. Samples 1–3 are published as whole
 * `app/page.tsx` files with their own provider; 4 and 5 print no provider and
 * are wrapped in `ThreadsProvider`. All talk to /api/copilotkit-threads.
 *
 * HARNESS_LAYOUT_CSS is layout-only and never touches doc code: the published
 * wrappers are `height: 100dvh`, which inside this demo's top bar would push
 * the chat input below the fold, and in a bare flex row `<CopilotChat>` has no
 * flex basis of its own. The rule caps the wrapper at its container and lets
 * the chat take the remaining width. Turn it off to see the samples raw.
 */
const HARNESS_LAYOUT_CSS = `[data-harness-sample] div[style*="100dvh"] { height: 100% !important; }
[data-harness-sample] div[style*="100dvh"] > :not(copilotkit-threads-drawer):not(main) { flex: 1 1 0%; min-width: 0; }`;

type Variant = "chat" | "sidebar" | "button" | "controlled" | "configured";

const VARIANTS: { id: Variant; label: string; blurb: string }[] = [
  { id: "chat", label: "1 · Drawer + chat", blurb: "CopilotThreadsDrawer + CopilotChat" },
  { id: "sidebar", label: "2 · Sidebar host", blurb: "Drawer beside CopilotSidebar" },
  { id: "button", label: "3 · Own New-conversation button", blurb: "useCopilotChatConfiguration().startNewThread()" },
  { id: "controlled", label: "4 · Controlled threadId", blurb: "threadId prop + onThreadSelect / onNewThread" },
  { id: "configured", label: "5 · Props + slot", blurb: "label, recentLabel, limit=3, renderRow, slot=header" },
];

export default function Page() {
  const [variant, setVariant] = useState<Variant>("chat");
  const [hideBuiltIn, setHideBuiltIn] = useState(false);
  const [harnessLayout, setHarnessLayout] = useState(true);
  const active = VARIANTS.find((v) => v.id === variant)!;

  return (
    <DemoFrame
      parentPath="/prebuilt-components/copilot-threads-drawer"
      subtitle={`agent: default · ${active.blurb}`}
    >
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-slate-200 p-3 dark:border-slate-800">
          {VARIANTS.map((v) => (
            <button
              key={v.id}
              type="button"
              data-testid={`variant-${v.id}`}
              onClick={() => setVariant(v.id)}
              className={`rounded-md border px-3 py-1.5 text-sm font-medium ${
                variant === v.id
                  ? "border-[var(--accent)] text-[var(--accent)]"
                  : "border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300"
              }`}
            >
              {v.label}
            </button>
          ))}
          <label className="ml-2 flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={hideBuiltIn}
              onChange={(e) => setHideBuiltIn(e.target.checked)}
            />
            Hide the Drawer&apos;s own new-conversation controls (doc CSS parts)
          </label>
          <label className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={harnessLayout}
              onChange={(e) => setHarnessLayout(e.target.checked)}
            />
            Harness layout fix (100dvh → 100%)
          </label>
        </div>
        {hideBuiltIn && <style>{HIDE_NEW_THREAD_CSS}</style>}
        {harnessLayout && <style>{HARNESS_LAYOUT_CSS}</style>}

        <div data-harness-sample className="min-h-0 flex-1 overflow-hidden">
          {variant === "chat" && <MainSample />}
          {variant === "sidebar" && <SidebarHostSample />}
          {variant === "button" && <NewConversationSample />}
          {variant === "controlled" && (
            <ThreadsProvider>
              <ControlledChat />
            </ThreadsProvider>
          )}
          {variant === "configured" && (
            <ThreadsProvider>
              <ConfiguredDrawer />
            </ThreadsProvider>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}
