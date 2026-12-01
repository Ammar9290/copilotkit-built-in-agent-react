"use client";

/**
 * The Reasoning Messages page's inline samples (not part of any showcase
 * demo), as published. The page's samples pass no `agentId`; the harness adds
 * `agentId="reasoning-default"` so they hit a reasoning-capable agent on the
 * shared runtime instead of the Quickstart `default` agent, which streams no
 * reasoning.
 */

import {
  CopilotChat,
  CopilotChatReasoningMessage,
} from "@copilotkit/react-core/v2";

//#region custom-header
function CustomHeader({
  isOpen,
  label,
  hasContent,
  isStreaming,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  isOpen?: boolean;
  label?: string;
  hasContent?: boolean;
  isStreaming?: boolean;
}) {
  return (
    <button
      className="flex w-full items-center gap-2 px-3 py-2 text-sm font-medium"
      {...props}
    >
      {isStreaming ? "🧠" : "💡"}
      <span>{label}</span>
      {hasContent && (
        <span className="ml-auto text-xs">{isOpen ? "Hide" : "Show"}</span>
      )}
    </button>
  );
}
//#endregion

//#region custom-content
function CustomContent({
  isStreaming,
  hasContent,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  isStreaming?: boolean;
  hasContent?: boolean;
}) {
  if (!hasContent && !isStreaming) return null;

  return (
    <div className="px-4 pb-3 text-sm text-gray-500 font-mono" {...props}>
      {children}
      {isStreaming && <span className="animate-pulse ml-1">▊</span>}
    </div>
  );
}
//#endregion

//#region render-prop
function MyReasoningLayout(props: React.ComponentProps<typeof CopilotChatReasoningMessage>) {
  return (
    <CopilotChatReasoningMessage {...props}>
      {({ header, toggle }) => (
        <div className="rounded-lg border bg-yellow-50 my-2">
          {header}
          {toggle}
        </div>
      )}
    </CopilotChatReasoningMessage>
  );
}
//#endregion

export function SubSlotChat() {
  //#region sub-slots
  return (
    <CopilotChat
      agentId="reasoning-default"
      messageView={{
        reasoningMessage: {
          header: CustomHeader,
          contentView: CustomContent,
        },
      }}
    />
  );
  //#endregion
}

export function RenderPropChat() {
  //#region render-prop-chat
  return (
    <CopilotChat
      agentId="reasoning-default"
      messageView={{
        reasoningMessage: MyReasoningLayout as typeof CopilotChatReasoningMessage,
      }}
    />
  );
  //#endregion
}
