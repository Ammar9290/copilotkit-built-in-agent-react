import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DOC_HTTP = `import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: { default: new HttpAgent({ url: process.env.AGENT_URL! }) },
  runner: new InMemoryAgentRunner(),
});`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/backend/custom-ag-ui-agent" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          An agent can be any subclass of AG-UI&apos;s <code>AbstractAgent</code>{" "}
          whose <code>run</code> returns an RxJS stream of events, registered
          in-process with no agent server. The second lesson is the clone: the
          runtime runs a copy of the registered instance per request, and the
          base <code>clone()</code> drops fields your constructor set. The demo
          runs the page&apos;s EchoAgent and SupportAgent, plus the
          SupportAgent with its override removed so the documented failure
          happens on screen.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "(EchoAgent) hello",
              "(clone override) How do I get a refund?",
              "(clone missing) How do I get a refund?",
            ]}
            expect={
              <>
                Echo replies exactly <code>You said: hello</code>. The support
                agent replies &ldquo;Support: refunds go back to the original
                card…&rdquo;. The clone-missing agent produces no reply; the
                event log shows <code>RUN_ERROR</code> and the server log shows{" "}
                <code>Cannot read properties of undefined (reading &apos;answer&apos;)</code>.
              </>
            }
            fail="The clone-missing agent answers: the runtime ran the registered instance rather than a clone, which contradicts the page."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCode file="frontend/src/app/backend/custom-ag-ui-agent/demo-chat/page.tsx" />
      </Panel>

      <Panel title="The runtime route" description="The page's registration sample, plus the two support agents.">
        <SourceCode file="frontend/src/app/api/copilotkit-custom-ag-ui-agent/[[...slug]]/route.ts" />
      </Panel>

      <Panel title="The agents, verbatim">
        <div className="space-y-4">
          <SourceCode file="frontend/src/copilotkit/backend/echo-agent.ts" />
          <SourceCode file="frontend/src/copilotkit/backend/support-agent.ts" />
        </div>
      </Panel>

      <Panel title="Harness stand-ins" description="A SupportClient implementation (the page defines only the interface) and the clone-less variant.">
        <SourceCode file="frontend/src/copilotkit/backend/support-harness.ts" />
      </Panel>

      <Panel title="Remote agents: HttpAgent — reference only" description="Needs a separate AG-UI server at AGENT_URL; see Self-managed agents for an HttpAgent pointed at a local stand-in.">
        <CodeBlock code={DOC_HTTP} filename="app/api/copilotkit/[[...slug]]/route.ts — as published" language="ts" />
      </Panel>

      <Callout tone="warn" title="Doc vs. installed packages">
        <ul className="space-y-1">
          <li>
            · Install step pins <code>@ag-ui/client@1.0.2</code>, but{" "}
            <code>@copilotkit/runtime@1.89.0</code> depends on{" "}
            <code>@ag-ui/client@1.0.5</code>. Following the page literally
            produces the duplicate copy the same step warns against. This repo
            has 1.0.5, deduped.
          </li>
          <li>
            · The page imports from <code>@/lib/echo-agent</code>; this repo
            keeps the files under <code>src/copilotkit/backend/</code> because{" "}
            <code>src/lib</code> holds the harness&apos;s own tooling.
          </li>
          <li>
            · Mounted at <code>/api/copilotkit-custom-ag-ui-agent</code>, not{" "}
            <code>/api/copilotkit</code>, so the shared runtime keeps its
            Quickstart <code>default</code>.
          </li>
        </ul>
      </Callout>
    </>
  );
}
