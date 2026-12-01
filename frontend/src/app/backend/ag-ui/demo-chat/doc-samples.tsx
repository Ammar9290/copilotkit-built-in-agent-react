"use client";

/**
 * Connect AG-UI agents — the page's two component samples, verbatim.
 *
 * Neither returns JSX (`AgentStatus` only reads fields, `EventLog` only logs),
 * so they cannot be rendered as `<AgentStatus />` without a type error. The
 * demo calls them from a host component instead, which runs their hooks in
 * that component — same behaviour, unchanged source.
 */
import { useEffect } from "react";
import { useAgent } from "@copilotkit/react-core/v2";

export function AgentStatus() {
  const { agent } = useAgent({ agentId: "research-agent" });

  // agent.messages  — conversation history
  // agent.state     — current shared state
  // agent.isRunning — whether the agent is running
}

export function EventLog() {
  const { agent } = useAgent({ agentId: "research-agent" });

  useEffect(() => {
    const subscription = agent.subscribe({
      onTextMessageContentEvent({ textMessageBuffer }) {
        console.log("Streaming text:", textMessageBuffer);
      },
      onToolCallEndEvent({ toolCallName, toolCallArgs }) {
        console.log("Tool called:", toolCallName, toolCallArgs);
      },
      onStateChanged({ agent }) {
        console.log("State changed:", agent.state);
      },
    });
    return () => subscription.unsubscribe();
  }, [agent]);
}
