import { RouteHeader } from "@/components/route-header";
import { SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, KeyValue, Panel, TryIt } from "@/components/ui";

const DOC_BEFORE_PROVIDER = `<CopilotKit runtimeUrl="/api/copilotkit" a2ui={{ catalog: myCatalog }}>`;

const DOC_BEFORE_RUNTIME = `const runtime = new CopilotRuntime({
  agents,
  a2ui: { injectA2UITool: false, agents: ["shop"] },
});`;

const DOC_BEFORE_CATALOG = `import { createCatalog, DynamicStringSchema } from "@copilotkit/a2ui-renderer";

const definitions = {
  Airport: {
    props: z.object({ code: DynamicStringSchema, city: DynamicStringSchema }),
  },
  Arrow: { props: z.object({}) },
};
const renderers = { Airport, Arrow };
export const myCatalog = createCatalog(definitions, renderers, {
  catalogId: "acme/flights",
  includeBasicCatalog: true,
});`;

const DOC_V1_RENDERER = `import { basicCatalogV1 } from "@copilotkit/a2ui-renderer";

<CopilotKit runtimeUrl="/api/copilotkit" a2ui={{ catalog: basicCatalogV1 }}>
  {/* Your app */}
</CopilotKit>`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/components/from-a2ui" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          A migration map from the older <code>a2ui</code> provider option and{" "}
          <code>@copilotkit/a2ui-renderer</code> (v0.9 by default) to the
          Components and surfaces engine (A2UI 1.0 only). The provider takes a
          UI instead of a catalog, the runtime drops its A2UI option, and a
          catalog becomes one <code>createGenerativeUI</code> entry per
          component with plain prop types and a description — bindings are
          resolved before your component sees them. The live demo runs the
          converted &quot;After&quot; flights catalog.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Show my flight from SFO (San Francisco) to JFK (New York): two Airports with an Arrow between them, in a Row",
            ]}
            expect="Two large IATA codes with their cities under them and a → between them, inside a standard Row/Card surface."
            fail="Text only, or a rejected operation naming an unknown component (Inspector › Generative UI › Surfaces)."
          />
        </div>
      </Panel>

      <Panel title="The demo (After)">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/generative-ui/components/from-a2ui/demo-chat/page.tsx" },
            { file: "frontend/src/app/generative-ui/components/from-a2ui/demo-chat/app-ui.ts" },
          ]}
        />
      </Panel>

      <Panel
        title="Before — reference only"
        description="The v0.9 side of the migration and the 'Use 1.0 with the React a2ui renderer' path. Not mounted: they need the v1 <CopilotKit> provider, an a2ui-configured runtime and an agent emitting a2ui operations, which is what the A2UI routes of this harness cover."
      >
        <div className="space-y-4">
          <CodeBlock code={DOC_BEFORE_PROVIDER} language="tsx" filename="Before — provider" />
          <CodeBlock code={DOC_BEFORE_RUNTIME} language="ts" filename="Runtime, before" />
          <CodeBlock code={DOC_BEFORE_CATALOG} language="ts" filename="Before — catalog" />
          <CodeBlock code={DOC_V1_RENDERER} language="tsx" filename="Use 1.0 with the React a2ui renderer" />
        </div>
      </Panel>

      <Panel title="v0.9 → 1.0 operation changes (summary)">
        <KeyValue
          rows={[
            ["Binding", '{ "path": "/x" } → { "@path": "/x" }'],
            ["Values", 'literal only → literal, @path or { "@call": … } at any depth'],
            ["Actions", '"action" → "onClick": { "event": … } or { "functionCall": … }'],
            ["Validation", 'in the agent → "checks": [{ condition, message }]'],
            ["Agent → renderer functions", "not in this version (callRendererFunction rejected)"],
          ]}
        />
      </Panel>

      <Callout tone="warn" title="Discrepancies and harness changes">
        <ul className="space-y-1.5">
          <li>
            · The After catalog uses <code>Airport</code>, <code>Arrow</code>{" "}
            and <code>z</code> without defining or importing them (stand-ins +
            added import).
          </li>
          <li>
            · Experimental: the page pins A2UI 1.0 at spec revision{" "}
            <code>cbaa5ee</code> and its support matrix is the only supported
            scope.
          </li>
        </ul>
      </Callout>
    </>
  );
}
