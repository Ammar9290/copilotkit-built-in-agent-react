import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DOC_PROD = `import { HttpAgent } from "@ag-ui/client";
import { CopilotKit } from "@copilotkit/react-core/v2";

const supportAgent = new HttpAgent({
  url: "https://agents.example.com/support",
});

<CopilotKit
  selfManagedAgents={{ "support-agent": supportAgent }}
>
  <YourApp />
</CopilotKit>;`;

const DOC_DEV = `import { HttpAgent } from "@ag-ui/client";
import { CopilotKit } from "@copilotkit/react-core/v2";

const myAgent = new HttpAgent({ url: "http://localhost:8000" });

<CopilotKit agents__unsafe_dev_only={{ "my-agent": myAgent }}>
  <YourApp />
</CopilotKit>;`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/backend/self-managed-agents" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Agents can be handed to the provider as instances instead of being
          discovered from a runtime, so the browser calls them directly and
          none of the runtime&apos;s auth or middleware applies.{" "}
          <code>selfManagedAgents</code> is the supported way;{" "}
          <code>agents__unsafe_dev_only</code> is the same map for local
          experiments. The demo runs both, a key collision between them, and a
          provider that mixes self-managed agents with runtime-discovered ones.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["(each mode) hello"]}
            expect={
              <>
                Each reply starts with its endpoint&apos;s label:{" "}
                <code>[selfManagedAgents support-agent]</code>,{" "}
                <code>[agents__unsafe_dev_only my-agent]</code>; the collision
                mode answers <code>[selfManagedAgents won]</code>. Combined
                mode: the left chat is the Quickstart model, the right one the
                echo endpoint. No request goes to <code>/api/copilotkit</code>{" "}
                in the first three modes (check the network tab).
              </>
            }
            fail="A 'Missing required prop runtimeUrl' error (the configuration check did not count the agents), or [agents__unsafe_dev_only won] in the collision mode."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCode file="frontend/src/app/backend/self-managed-agents/demo-chat/page.tsx" />
      </Panel>

      <Panel title="The AG-UI endpoint the agents point at (harness)" description="A bare SSE route that speaks AG-UI — no CopilotKit runtime.">
        <SourceCode file="frontend/src/app/api/ag-ui-echo-server/route.ts" />
      </Panel>

      <Panel title="The page's samples, as published">
        <div className="space-y-4">
          <CodeBlock code={DOC_PROD} filename="Production: self-managed agents — as published" language="tsx" />
          <CodeBlock code={DOC_DEV} filename="Development: local agents — as published" language="tsx" />
        </div>
      </Panel>

      <Callout tone="premium" title="Enterprise plan">
        The page places <code>selfManagedAgents</code> under the CopilotKit
        Intelligence Enterprise plan for production use. On localhost it runs
        without a license key here; whether a production build enforces a key
        is not testable locally.
      </Callout>

      <Callout tone="warn" title="Departures">
        The published URLs (<code>agents.example.com/support</code>,{" "}
        <code>localhost:8000</code>) point at servers this repo does not have,
        so every <code>HttpAgent</code> targets{" "}
        <code>/api/ag-ui-echo-server?label=…</code> instead. Everything else —
        the props, the keys, the <code>agentId</code>s — is the page&apos;s.
      </Callout>
    </>
  );
}
