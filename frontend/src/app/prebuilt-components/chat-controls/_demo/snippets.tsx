"use client";

/**
 * The Open, close, and feedback page's samples. Each region is the page's
 * snippet as published; the page ships no showcase demo, so there is no
 * surrounding app code to copy and only `analytics` (below) is a stand-in.
 */

import {
  CopilotChat,
  CopilotSidebar,
  useCopilotChatConfiguration,
} from "@copilotkit/react-core/v2";
import { useState } from "react";

// ── STAND-IN ────────────────────────────────────────────────────────────────
// The feedback sample calls a global `analytics.track(...)` the page never
// defines. This stand-in records each call so the demo can show it on screen.
export type TrackedEvent = { name: string; props: Record<string, unknown>; at: string };
const listeners = new Set<(e: TrackedEvent) => void>();
export const analytics = {
  track(name: string, props: Record<string, unknown>) {
    const event = { name, props, at: new Date().toLocaleTimeString() };
    console.info("[analytics stand-in]", name, props);
    listeners.forEach((l) => l(event));
  },
  subscribe(listener: (e: TrackedEvent) => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
// ────────────────────────────────────────────────────────────────────────────

//#region controlled
function Layout() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <nav>
        <button onClick={() => setChatOpen(true)}>Ask the assistant</button>
      </nav>

      <CopilotSidebar open={chatOpen} onOpenChange={setChatOpen} />
    </>
  );
}
//#endregion

//#region open-chat-button
function OpenChatButton() {
  const config = useCopilotChatConfiguration();

  // setModalOpen is only present when a provider in the tree owns modal state
  // (the prebuilt CopilotPopup / CopilotSidebar create it for you).
  if (!config?.setModalOpen) return null;

  return (
    <button onClick={() => config.setModalOpen(true)}>
      Ask the assistant
    </button>
  );
}
//#endregion

/** The page's toggle one-liner, wrapped in a component so it has a `config`. */
function ToggleChatButton() {
  const config = useCopilotChatConfiguration();
  if (!config?.setModalOpen) return null;
  //#region toggle
  return (
    <button onClick={() => config.setModalOpen(!config.isModalOpen)}>
      {config.isModalOpen ? "Close chat" : "Open chat"}
    </button>
  );
  //#endregion
}

function DefaultOpenSidebar() {
  //#region default-open
  return <CopilotSidebar defaultOpen={false} />;
  //#endregion
}

function FeedbackChat() {
  //#region feedback
  return (
    <CopilotChat
      messageView={{
        assistantMessage: {
          onThumbsUp: (message) => {
            analytics.track("feedback", { messageId: message.id, value: "up" });
          },
          onThumbsDown: (message) => {
            analytics.track("feedback", { messageId: message.id, value: "down" });
          },
        },
      }}
    />
  );
  //#endregion
}

export { DefaultOpenSidebar, FeedbackChat, Layout, OpenChatButton, ToggleChatButton };
