"use client";

import { CopilotChat, useAgent, useFrontendTool } from "@copilotkit/react-core/v2";
import { useEffect, useState } from "react";
import { z } from "zod";

import { RawEventLog } from "@/app/backend/_components/raw-event-log";
import { DemoFrame } from "@/components/demo-frame";

import { AgentStatus, EventLog } from "./doc-samples";

/**
 * Connect AG-UI agents: `useAgent` hands back the AbstractAgent (a proxy over
 * the runtime) for `research-agent`, and `agent.subscribe` taps its event
 * stream.
 *
 * - The page's AgentStatus and EventLog run unchanged (EventLog writes to the
 *   browser console).
 * - HARNESS: a readout of the fields AgentStatus names, the full raw event
 *   log, and one frontend tool so `onToolCallEndEvent` has something to see.
 */

function DocSamplesHost() {
  AgentStatus();
  EventLog();
  return null;
}

function AgentReadout() {
  const { agent } = useAgent({ agentId: "research-agent" });
  // HARNESS: the threadId is a random id that differs between the server render and the client,
  // so it is shown only after mount (otherwise this readout itself causes a hydration error).
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <dl data-testid="agent-readout" className="grid grid-cols-[8rem_1fr] gap-x-3 gap-y-1 p-3 text-xs">
      <dt className="text-slate-500">class</dt>
      <dd><code>{agent.constructor.name}</code></dd>
      <dt className="text-slate-500">agentId</dt>
      <dd><code>{agent.agentId}</code></dd>
      <dt className="text-slate-500">isRunning</dt>
      <dd><code data-testid="agent-running">{String(agent.isRunning)}</code></dd>
      <dt className="text-slate-500">messages</dt>
      <dd><code data-testid="agent-message-count">{agent.messages.length}</code></dd>
      <dt className="text-slate-500">state</dt>
      <dd className="break-all"><code>{JSON.stringify(agent.state)}</code></dd>
      <dt className="text-slate-500">threadId</dt>
      <dd className="break-all"><code>{mounted ? agent.threadId : ""}</code></dd>
    </dl>
  );
}

export default function Page() {
  // HARNESS: one tool call to observe.
  useFrontendTool({
    name: "roll_dice",
    description: "Roll an N-sided die and return the result.",
    parameters: z.object({ sides: z.number().describe("Number of sides") }),
    handler: async ({ sides }) => 1 + Math.floor(Math.random() * Math.max(2, sides)),
    agentId: "research-agent",
  });

  return (
    <DemoFrame parentPath="/backend/ag-ui" subtitle="research-agent · live AG-UI event stream">
      <DocSamplesHost />
      <div className="grid h-full grid-cols-1 lg:grid-cols-2">
        <div className="min-h-0 border-b border-slate-200 lg:border-b-0 lg:border-r dark:border-slate-800">
          <CopilotChat
            agentId="research-agent"
            labels={{
              welcomeMessageText: "Every event this chat receives is on the right. Ask it to roll a 20-sided die to see a tool call.",
            }}
          />
        </div>
        <div className="grid min-h-0 grid-rows-[auto_1fr]">
          <div className="border-b border-slate-200 dark:border-slate-800">
            <AgentReadout />
          </div>
          <RawEventLog agentId="research-agent" />
        </div>
      </div>
    </DemoFrame>
  );
}
