import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DOC_SLOT = `import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { HttpAgent } from "@ag-ui/client";

const runtime = new CopilotRuntime({
  agents: {
    my_agent: new HttpAgent({ url: "http://localhost:8000/" }),
  },
});`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/backend/ag-ui" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Whatever the backend, the browser sees one interface: the AG-UI{" "}
          <code>AbstractAgent</code> that <code>useAgent</code> returns. With
          a runtime it is a proxy that turns <code>runAgent()</code> into a
          runtime request and the SSE reply into events. The demo runs the
          page&apos;s two samples on <code>research-agent</code> and shows,
          beside the chat, the agent&apos;s live fields and every raw event
          the subscription receives — the inspectable protocol view this
          harness uses for testing.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["Summarize what AG-UI is in one sentence.", "Roll a 20-sided die."]}
            expect={
              <>
                The raw log fills with <code>RUN_STARTED</code>,{" "}
                <code>TEXT_MESSAGE_*</code> and <code>RUN_FINISHED</code>; the
                dice prompt adds <code>TOOL_CALL_START/ARGS/END</code> for{" "}
                <code>roll_dice</code>. The readout shows the proxy class,{" "}
                <code>isRunning</code> flipping to <code>true</code> and back,
                and the message count growing. The browser console prints the
                page&apos;s <code>Streaming text:</code> /{" "}
                <code>Tool called:</code> lines.
              </>
            }
            fail="No events while text streams (the subscription is on a different agent instance than the chat), or 'useAgent: Agent research-agent not found' (the agent is not registered)."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCode file="frontend/src/app/backend/ag-ui/demo-chat/page.tsx" />
      </Panel>

      <Panel title="The page's samples, verbatim">
        <SourceCode file="frontend/src/app/backend/ag-ui/demo-chat/doc-samples.tsx" />
      </Panel>

      <Panel title="The raw event panel (harness)">
        <SourceCode file="frontend/src/app/backend/_components/raw-event-log.tsx" />
      </Panel>

      <Panel title="How agents slot into the runtime — reference">
        <CodeBlock code={DOC_SLOT} filename="as published" language="ts" />
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          Needs an AG-UI server on port 8000. Here <code>research-agent</code>{" "}
          is a <code>BuiltInAgent</code> on the shared runtime (
          <code>src/copilotkit/groups/backend.ts</code>); the request path the
          page lists — resolve by id, clone, run through the AgentRunner,
          stream SSE — is the same.
        </p>
      </Panel>

      <Callout tone="warn" title="Doc notes">
        <ul className="space-y-1">
          <li>
            · Neither sample component returns JSX, so neither can be mounted
            as <code>&lt;AgentStatus /&gt;</code> under TypeScript. The demo
            calls them from a host component instead.
          </li>
          <li>
            · The callback table lists <code>onRunErrorEvent</code> etc. but
            not the catch-all <code>onEvent</code>, which is what the raw panel
            uses; it exists on <code>AgentSubscriber</code> in{" "}
            <code>@ag-ui/client@1.0.5</code>.
          </li>
        </ul>
      </Callout>
    </>
  );
}
