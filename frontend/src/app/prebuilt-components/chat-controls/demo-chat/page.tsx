"use client";

import { CopilotChatConfigurationProvider } from "@copilotkit/react-core/v2";
import { useEffect, useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

import {
  analytics,
  DefaultOpenSidebar,
  FeedbackChat,
  Layout,
  OpenChatButton,
  ToggleChatButton,
  type TrackedEvent,
} from "../_demo/snippets";

/**
 * Harness shell around the page's snippets: one tab per task, mounted one at a
 * time so only one sidebar is on screen. All tabs talk to the root provider's
 * `default` agent (none of the snippets name an `agentId`).
 */

type Tab = "controlled" | "context" | "default-open" | "feedback";

const TABS: { id: Tab; label: string; blurb: string }[] = [
  { id: "controlled", label: "open / onOpenChange", blurb: "Your state owns the sidebar" },
  { id: "context", label: "setModalOpen", blurb: "Chat configuration context" },
  { id: "default-open", label: "defaultOpen", blurb: "Uncontrolled starting state" },
  { id: "feedback", label: "Thumbs feedback", blurb: "onThumbsUp / onThumbsDown" },
];

const BTN =
  "[&_button]:rounded-md [&_button]:border [&_button]:border-slate-300 [&_button]:px-3 [&_button]:py-1.5 [&_button]:text-sm [&_button]:font-medium [&_button:hover]:bg-slate-100 dark:[&_button]:border-slate-600 dark:[&_button:hover]:bg-slate-800";

export default function Page() {
  const [tab, setTab] = useState<Tab>("controlled");
  const active = TABS.find((t) => t.id === tab)!;

  return (
    <DemoFrame parentPath="/prebuilt-components/chat-controls" subtitle={active.blurb}>
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 flex-wrap gap-2 border-b border-slate-200 p-3 dark:border-slate-800">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              data-testid={`tab-${t.id}`}
              onClick={() => setTab(t.id)}
              className={`rounded-md border px-3 py-1.5 text-sm font-medium ${
                tab === t.id
                  ? "border-[var(--accent)] text-[var(--accent)]"
                  : "border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className={`min-h-0 flex-1 ${BTN}`}>
          {tab === "controlled" && (
            <div className="p-6">
              <p className="mb-3 text-sm text-slate-500">
                The button lives outside the sidebar and flips your own{" "}
                <code>chatOpen</code> state.
              </p>
              <Layout />
            </div>
          )}

          {tab === "context" && (
            <div className="space-y-6 p-6">
              <section>
                <p className="mb-2 text-sm text-slate-500">
                  Inside one <code>CopilotChatConfigurationProvider isModalDefaultOpen=&#123;false&#125;</code>{" "}
                  that wraps both the buttons and the sidebar:
                </p>
                <CopilotChatConfigurationProvider isModalDefaultOpen={false}>
                  <div className="flex gap-2">
                    <OpenChatButton />
                    <ToggleChatButton />
                  </div>
                  <DefaultOpenSidebar />
                </CopilotChatConfigurationProvider>
              </section>
              <section>
                <p className="mb-2 text-sm text-slate-500">
                  The same <code>OpenChatButton</code> with no modal-owning provider above it
                  (expected: renders nothing):
                </p>
                <div
                  data-testid="open-chat-button-outside"
                  className="min-h-10 rounded border border-dashed border-slate-300 p-2 dark:border-slate-700"
                >
                  <OpenChatButton />
                </div>
              </section>
            </div>
          )}

          {tab === "default-open" && (
            <div className="p-6 text-sm text-slate-500">
              <code>&lt;CopilotSidebar defaultOpen=&#123;false&#125; /&gt;</code> starts closed; the
              launcher in the corner opens it and the sidebar manages itself from there.
              <DefaultOpenSidebar />
            </div>
          )}

          {tab === "feedback" && (
            <div className="grid h-full min-h-0 grid-cols-1 md:grid-cols-[1fr_18rem]">
              <div className="min-h-0">
                <FeedbackChat />
              </div>
              <FeedbackLog />
            </div>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}

/** Harness readout of what the `analytics` stand-in received. */
function FeedbackLog() {
  const [events, setEvents] = useState<TrackedEvent[]>([]);
  useEffect(() => analytics.subscribe((e) => setEvents((prev) => [e, ...prev])), []);

  return (
    <aside
      data-testid="feedback-log"
      className="min-h-0 overflow-y-auto border-l border-slate-200 p-3 text-xs dark:border-slate-800"
    >
      <p className="font-semibold text-slate-700 dark:text-slate-200">analytics.track calls</p>
      {events.length === 0 ? (
        <p className="mt-2 text-slate-500">None yet — rate an assistant reply.</p>
      ) : (
        <ul className="mt-2 space-y-1.5">
          {events.map((e, i) => (
            <li key={i} data-testid="feedback-event" className="font-mono">
              {e.at} {e.name} {JSON.stringify(e.props)}
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
