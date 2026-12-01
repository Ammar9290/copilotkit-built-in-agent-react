"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";

import { HttpProbe } from "@/app/backend/_components/http-probe";
import { RawEventLog } from "@/app/backend/_components/raw-event-log";
import { DemoFrame } from "@/components/demo-frame";

/**
 * Copilot Runtime › Setting up the runtime, step 2: the frontend pointed at
 * the runtime with `<CopilotKit runtimeUrl>`. The URL is this page's own
 * runtime (app/api/copilotkit-copilot-runtime), which is the page's route file
 * with the "default agent" sample filled in.
 *
 * No `agentId` anywhere — the chat resolves the agent registered as `default`,
 * which is the page's "The default agent" lesson.
 *
 * Right-hand column (harness): every raw AG-UI event the chat receives, and
 * probes for "Which name identifies an agent" — /info lists the registry
 * keys, and a run addressed to an unregistered key is refused.
 */
const RUNTIME = "/api/copilotkit-copilot-runtime";

export default function Page() {
  return (
    <DemoFrame parentPath="/backend/copilot-runtime" subtitle={`${RUNTIME} · default agent`}>
      <CopilotKit runtimeUrl={RUNTIME}>
        <div className="grid h-full grid-cols-1 lg:grid-cols-2">
          <div className="min-h-0 border-b border-slate-200 lg:border-b-0 lg:border-r dark:border-slate-800">
            <CopilotChat
              labels={{
                welcomeMessageText:
                  "This chat names no agent, so it talks to `default`. Every event it receives is listed on the right.",
              }}
            />
          </div>
          <div className="grid min-h-0 grid-rows-[1fr_auto]">
            <RawEventLog />
            <div className="max-h-[45vh] overflow-y-auto border-t border-slate-200 p-3 dark:border-slate-800">
              <HttpProbe
                probes={[
                  {
                    label: "registered keys",
                    method: "GET",
                    url: `${RUNTIME}/info`,
                    expect: 200,
                  },
                  {
                    label: "a key the runtime never registered",
                    method: "POST",
                    url: `${RUNTIME}/agent/my_agent/run`,
                    body: {
                      threadId: "probe-thread",
                      runId: "probe-run",
                      messages: [],
                      tools: [],
                      context: [],
                      state: {},
                      forwardedProps: {},
                    },
                    expect: 404,
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </CopilotKit>
    </DemoFrame>
  );
}
