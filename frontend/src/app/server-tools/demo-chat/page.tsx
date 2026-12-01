"use client";

import { CopilotChat, useDefaultRenderTool } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

/**
 * A chat against `server-tools`, the agent carrying the page's `getWeather`.
 *
 * The page's code is all server-side (`copilotkit/capabilities/server-tools.ts`).
 * The wildcard renderer below is harness glue so the call shows up in the
 * transcript; without it the tool still runs, but only its effect on the reply
 * is visible. The page mentions render-only registrations in prose but prints
 * no frontend code for them.
 */
export default function Page() {
  useDefaultRenderTool({
    render: ({ name, status, result }) => (
      <div
        data-testid="server-tool-call"
        data-status={status}
        className="my-2 rounded-md border border-slate-300 p-2 font-mono text-xs dark:border-slate-700"
      >
        <span>
          {status === "complete" ? "✓" : "⏳"} {name}
        </span>
        {status === "complete" && result && (
          <pre className="mt-1 overflow-x-auto">
            {typeof result === "string" ? result : JSON.stringify(result, null, 2)}
          </pre>
        )}
      </div>
    ),
  });

  return (
    <DemoFrame parentPath="/server-tools" subtitle="defineTool · getWeather · maxSteps 2">
      <CopilotChat
        agentId="server-tools"
        labels={{
          welcomeMessageText:
            "Try: What is the weather in Paris? The tool result appears before the reply.",
        }}
      />
    </DemoFrame>
  );
}
