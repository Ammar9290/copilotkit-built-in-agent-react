import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

import { DroppedPlumbing, TanStackBreak } from "../../_genui-main/notes";

const DOC_MIDDLEWARE = `import { A2UIMiddleware } from "@ag-ui/a2ui-middleware";

agent.use(new A2UIMiddleware({ injectA2UITool: false }));`;

const D = "frontend/src/a2ui/dynamic-schema";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/a2ui/dynamic-schema" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          A bring-your-own catalog in three files. <code>definitions.ts</code> holds Zod
          props and descriptions. <code>renderers.tsx</code> holds the React components.{" "}
          <code>catalog.ts</code> calls <code>createCatalog(..., includeBasicCatalog)</code>.
          The catalog goes on the provider. Two <code>useAgentContext</code> entries supply a
          fictional sales dataset and layout rules. The agent&apos;s own{" "}
          <code>generate_a2ui</code> tool runs a second LLM. That LLM designs a surface from
          the serialised catalog and returns an <code>a2ui_operations</code> container, which
          the runtime&apos;s A2UI middleware renders in the chat.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Show me my sales dashboard for this quarter.",
              "How are our sales reps performing against quota?",
              "Are any accounts or pipeline deals at risk this quarter?",
            ]}
            expect="A progress indicator, then a composed surface. The dashboard prompt gives a row of 4 Metric tiles ($4.2M revenue ↑12%, …) [data-testid=declarative-metric], a PieChart of revenue by region and a BarChart Jan–Jun [declarative-pie-chart / declarative-bar-chart]. The reps prompt gives a DataTable [declarative-data-table] plus a bar chart. The risk prompt gives cards with StatusBadges for Northwind, Cascadia and Atlas."
            fail="'Catalog not found' means the catalog id isn't pinned. Raw { path } objects or React error #31 mean zod 4 definitions leaked in (see the zod note). An error banner on send is the @tanstack/ai version break."
          />
        </div>
      </Panel>

      <TanStackBreak />

      <Panel title="Frontend (from the page's Code tab)" description="The showcase folder declarative-gen-ui, copied to src/a2ui/dynamic-schema for the zod 3 link.">
        <SourceCodeGroup
          files={[
            { file: `${D}/page.tsx` },
            { file: `${D}/chat.tsx` },
            { file: `${D}/sales-context.ts` },
            { file: `${D}/suggestions.ts` },
            { file: `${D}/a2ui/definitions.ts` },
            { file: `${D}/a2ui/renderers.tsx` },
            { file: `${D}/a2ui/catalog.ts` },
          ]}
          note="_components/badge.tsx and button.tsx are the demo's leaf UI, copied from the showcase. The unused card.tsx and separator.tsx were left out. separator.tsx imports @radix-ui/react-separator, which isn't installed, and nothing imports it."
        />
      </Panel>

      <Panel title="Runtime and agent (from the Code tab)">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/api/copilotkit-declarative-gen-ui/route.ts" },
            { file: "frontend/src/copilotkit/genui-main/factory/a2ui-factory.ts" },
          ]}
        />
      </Panel>

      <Panel title="Opt-out path (as published, shown)" description="For agents that don't get the tool injected. Not used by the built-in demo.">
        <CodeBlock code={DOC_MIDDLEWARE} language="ts" filename="as published" />
      </Panel>

      <DroppedPlumbing />

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · <strong>The page contradicts its own demo.</strong> The prose says the catalog
            auto-injects <code>generate_a2ui</code> and the runtime needs no <code>a2ui</code>{" "}
            block. The embedded runtime sets <code>a2ui: &#123; injectA2UITool: false,
            defaultCatalogId &#125;</code>, and its factory defines <code>generate_a2ui</code>{" "}
            itself.
          </li>
          <li>
            · The 3-file table says the files live under <code>frontend/src/app/a2ui/</code>.
            The code titles say <code>src/app/demos/declarative-gen-ui/a2ui/</code>.
          </li>
          <li>
            · <code>@ag-ui/a2ui-middleware</code> in the opt-out snippet is not installed.
            That snippet is shown only.
          </li>
          <li>
            · The agent tool step shows LangGraph Python (<code>get_a2ui_tools</code>). For the
            built-in agent it links to the showcase <code>a2ui-factory.ts</code>, which is
            what runs here.
          </li>
          <li>
            · zod: the renderer (1.89.0) still uses zod 3. <code>src/a2ui/node_modules/zod</code>{" "}
            is a junction to the renderer&apos;s nested zod 3.25.76, created by{" "}
            <code>npm postinstall</code>.
          </li>
        </ul>
      </Callout>

      <Panel title="Harness wrapper">
        <SourceCode file="frontend/src/app/generative-ui/a2ui/dynamic-schema/demo-chat/page.tsx" />
      </Panel>
    </>
  );
}
