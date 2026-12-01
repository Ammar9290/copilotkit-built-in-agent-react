import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

import { DroppedPlumbing, TanStackBreak } from "../../_genui-main/notes";

const DOC_RUNTIME = `const runtime = new CopilotRuntime({
  agents: { "a2ui-fixed-schema": agent },
  a2ui: { injectA2UITool: false, agents: ["a2ui-fixed-schema"] },
});`;

const DOC_DYN = `import { DynamicStringSchema } from "@copilotkit/a2ui-renderer";`;

const D = "frontend/src/a2ui/fixed-schema";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/a2ui/fixed-schema" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The flight card&apos;s component tree is a fixed literal in the agent factory. It
          is built from Card / Column / Row and five custom components: Title, Airport,
          Arrow, AirlineBadge, PriceTag. The model only fills in four fields when it calls{" "}
          <code>display_flight</code>. The tool returns{" "}
          <code>createSurface + updateComponents + updateDataModel</code>, and the A2UI
          middleware renders that as a surface. Bound props are declared as dynamic strings,
          so the binder resolves <code>&#123; path &#125;</code> before the renderer runs.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["Find me a flight from SFO to JFK on United for $289."]}
            expect="A flight card [data-testid=a2ui-fixed-card] titled 'Flight Details', with SFO → JFK, a United badge, a $289 price tag and a 'Book flight' button. Clicking the button sends a book_flight action back to the agent in a new run."
            fail="React error #31 ('object with keys {path}') means a bound prop was typed as plain z.string(), or zod 4 reached the definitions. An error banner on send is the @tanstack/ai version break."
          />
        </div>
      </Panel>

      <TanStackBreak />

      <Panel title="Frontend (from the page's Code tab)" description="The showcase folder a2ui-fixed-schema, copied to src/a2ui/fixed-schema for the zod 3 link.">
        <SourceCodeGroup
          files={[
            { file: `${D}/page.tsx` },
            { file: `${D}/chat.tsx` },
            { file: `${D}/suggestions.ts` },
            { file: `${D}/a2ui/definitions.ts` },
            { file: `${D}/a2ui/renderers.tsx` },
            { file: `${D}/a2ui/catalog.ts` },
          ]}
          note="_components/ (card, badge, button, separator) is the demo's own leaf UI, copied from the showcase unchanged."
        />
      </Panel>

      <Panel title="Runtime and agent (from the Code tab)">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/api/copilotkit-a2ui-fixed-schema/route.ts" },
            { file: "frontend/src/copilotkit/genui-main/factory/a2ui-fixed-schema-factory.ts" },
          ]}
        />
      </Panel>

      <Panel title="Inline snippets (as published, shown)">
        <div className="space-y-4">
          <CodeBlock code={DOC_RUNTIME} language="ts" filename="app/api/copilotkit/route.ts — prose" />
          <CodeBlock code={DOC_DYN} language="ts" filename="helper export" />
        </div>
      </Panel>

      <DroppedPlumbing />

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · The prose runtime adds <code>agents: [&quot;a2ui-fixed-schema&quot;]</code> to the{" "}
            <code>a2ui</code> block. The Code-tab route (what runs here) has only{" "}
            <code>injectA2UITool: false</code>.
          </li>
          <li>
            · The second factory code block on the page is a region extract. It drops the{" "}
            <code>DEMO_AGENT_LOOP_STRATEGY</code> import and the whole{" "}
            <code>createA2UIFixedSchemaAgent</code> export, so it isn&apos;t a complete file.
            The full file comes from the Code tab.
          </li>
          <li>
            · The demo&apos;s <code>page.tsx</code> comment points at{" "}
            <code>src/agents/a2ui_fixed.py</code> and a <code>flight_schema.json</code>{" "}
            (LangGraph Python). For the built-in agent, the schema is the inline{" "}
            <code>FLIGHT_SCHEMA</code> literal.
          </li>
          <li>
            · The &ldquo;Action handlers&rdquo; link goes to{" "}
            <code>/generative-ui/a2ui/advanced</code>, which is off the sidebar.
          </li>
        </ul>
      </Callout>

      <Panel title="Harness wrapper">
        <SourceCode file="frontend/src/app/generative-ui/a2ui/fixed-schema/demo-chat/page.tsx" />
      </Panel>
    </>
  );
}
