"use client";

import { useAgent } from "@copilotkit/react-core/v2";

/**
 * "Driving one agent per thread": the page's `useAgent` call, verbatim, for
 * whichever thread is selected. The strip only reads the instance — it is a
 * separate proxied agent from the chat's, pinned to the same thread.
 */
export function ThreadAgentStrip({ threadId }: { threadId: string }) {
  //#region use-agent
  const { agent } = useAgent({
    agentId: `chat-${threadId}`, // local id, unique per mounted thread
    runtimeAgentId: "default",   // the one runtime agent they all route to
    threadId,                    // the thread this instance is pinned to
  });
  //#endregion

  return (
    <div
      data-testid="thread-agent-strip"
      className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-slate-200 px-4 py-2 font-mono text-xs text-slate-500 dark:border-slate-800"
    >
      <span>useAgent → agentId={agent.agentId}</span>
      <span>threadId={agent.threadId}</span>
      <span>messages={agent.messages.length}</span>
      <span>{agent.isRunning ? "running" : "idle"}</span>
    </div>
  );
}
