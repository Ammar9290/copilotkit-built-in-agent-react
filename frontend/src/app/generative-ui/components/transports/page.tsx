import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, KeyValue, Panel, TryIt } from "@/components/ui";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/components/transports" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Two ways for UI to reach the browser with the same catalogs and
          surfaces: the default tool transport (the runtime injects{" "}
          <code>render_ui</code> and validates operations as they stream) and
          the markdown transport (<code>```a2ui</code> blocks inside the reply,
          validated only in the app). <code>agentIds</code> on the provider
          restricts generative UI to listed agents; the runtime&apos;s own{" "}
          <code>generativeUI</code> option decides when <code>render_ui</code>{" "}
          is added.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["Compare the Starter, Team, and Enterprise plans in a table"]}
            expect={
              <>
                Tool: a table surface, with a <code>render_ui</code> tool call
                in Inspector › AG-UI Events. Markdown: the same kind of table,
                rendered inside the text reply, with no tool call. agentIds
                [&quot;shop&quot;]: a plain markdown/text answer — no surface.
                Runtime true: same as Tool.
              </>
            }
            fail="agentIds variant still renders a surface (the filter is ignored), or the markdown variant shows raw JSON in a code block."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCode file="frontend/src/app/generative-ui/components/transports/demo-chat/page.tsx" />
      </Panel>

      <Panel
        title="Runtime option generativeUI: true"
        description="The page publishes only the CopilotRuntime call; the agent is the Try it factory agent."
      >
        <SourceCode file="frontend/src/app/api/copilotkit-genui-transports/[[...slug]]/route.ts" />
      </Panel>

      <Panel title="Runtime generativeUI values (per the page)">
        <KeyValue
          rows={[
            ["left out", "render_ui for every run that carries a tool-transport catalog"],
            ["true", "every run"],
            ['{ agents: ["shop"] }', "every run of those agents"],
            ["false", "never"],
          ]}
        />
      </Panel>

      <Callout tone="warn" title="Discrepancies and harness changes">
        <ul className="space-y-1.5">
          <li>
            · The runtime snippet&apos;s file title is{" "}
            <code>app/api/copilotkit/route.ts</code> (no catch-all), unlike
            Try it&apos;s <code>[[...slug]]</code>; this repo uses the catch-all.
            It also drops <code>runner: new InMemoryAgentRunner()</code>, kept
            dropped here.
          </li>
          <li>
            · No agent named <code>shop</code> exists in the published runtime,
            so the agentIds variant can only show the negative case.
          </li>
          <li>· Same TanStack <code>threadId</code> type error as the Try it runtime.</li>
        </ul>
      </Callout>
    </>
  );
}
