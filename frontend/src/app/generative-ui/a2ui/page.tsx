import Link from "next/link";

import { RouteHeader } from "@/components/route-header";
import { Callout, CodeBlock, KeyValue, Panel } from "@/components/ui";

const DOC_PROVIDER = `import { CopilotKit } from "@copilotkit/react-core/v2";

<CopilotKit runtimeUrl="/api/copilotkit" a2ui={{ catalog: myCatalog }}>
  {children}
</CopilotKit>;`;

const DOC_RUNTIME = `import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: { default: myAgent },
  a2ui: { injectA2UITool: true },
  runner: new InMemoryAgentRunner(),
});`;

const DOC_PY = `from copilotkit import a2ui

a2ui.create_surface(surface_id, catalog_id=...)
a2ui.update_components(surface_id, components)
a2ui.update_data_model(surface_id, {"items": data})
a2ui.render(operations=[...])  # wraps in a2ui_operations and serializes`;

const DOC_CSS = `.a2ui-surface {
  --a2ui-color-surface: #fafafa; /* card, modal, chip and button backgrounds */
  --a2ui-color-border: #e5e5e5; /* borders, tab rule, divider */
  --a2ui-color-muted: #737373; /* captions and secondary text */
  --a2ui-color-error: #dc2626; /* validation errors */
  --a2ui-primary-color: #2563eb; /* primary buttons, selected chips, active tab */
}`;

const link = "text-[var(--accent)] underline underline-offset-4";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/a2ui" />

      <Panel title="What the page covers">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          An A2UI v0.9 surface is built from three operations: <code>createSurface</code>,{" "}
          <code>updateComponents</code>, <code>updateDataModel</code>. The frontend renders
          it from a component catalog. There are two ways to turn A2UI on. Pass a catalog on
          the provider: this enables A2UI and injects the A2UI tool. Or set an{" "}
          <code>a2ui</code> block on the runtime. Setting <code>injectA2UITool: false</code>{" "}
          means the agent brings its own tool. The two approaches each have a live route:
        </p>
        <ul className="mt-3 space-y-1 text-sm">
          <li>
            ·{" "}
            <Link className={link} href="/generative-ui/a2ui/dynamic-schema">
              Dynamic Schema
            </Link>
            : a second LLM writes both the schema and the data.
          </li>
          <li>
            ·{" "}
            <Link className={link} href="/generative-ui/a2ui/fixed-schema">
              Fixed Schema
            </Link>
            : the schema is authored ahead of time and the agent fills in data only.
          </li>
        </ul>
      </Panel>

      <Panel title="Setup snippets (as published, shown)">
        <div className="space-y-4">
          <CodeBlock code={DOC_PROVIDER} filename="app/page.tsx — catalog on the provider (recommended)" language="tsx" />
          <CodeBlock code={DOC_RUNTIME} filename="app/api/copilotkit/[[...slug]]/route.ts — runtime, no catalog" language="ts" />
          <CodeBlock code={DOC_PY} filename="Python SDK helpers (not applicable to the built-in agent)" language="python" />
          <CodeBlock code={DOC_CSS} filename="Colors and dark mode" language="css" />
        </div>
      </Panel>

      <Panel title="Where each switch is exercised in this repo">
        <KeyValue
          rows={[
            ["Catalog on provider", "both A2UI demos (a2ui={{ catalog }})"],
            ["injectA2UITool: false", "both demo runtimes: each agent owns its tool (generate_a2ui / display_flight)"],
            ["injectA2UITool: true", "not exercised: no published built-in-agent demo uses it"],
            ["defaultCatalogId", "dynamic-schema runtime pins declarative-gen-ui-catalog"],
          ]}
        />
      </Panel>

      <Callout tone="warn" title="Doc notes">
        <ul className="space-y-1.5">
          <li>
            · The page says a provider catalog injects <code>render_a2ui</code>. LangGraph
            agents get <code>generate_a2ui</code> instead. Both built-in-agent demos opt out (
            <code>injectA2UITool: false</code>) and define their own tool, so the injected
            path is not shown anywhere for this framework.
          </li>
          <li>
            · The only code sample for building operations is the Python SDK. The
            TypeScript equivalent exists only inside the showcase factories (
            <code>a2ui-fixed-schema-factory.ts</code>).
          </li>
          <li>
            · The linked pages <code>/generative-ui/a2ui/styling</code> and{" "}
            <code>/generative-ui/a2ui/advanced</code> load (200) but are not in the sidebar.
          </li>
          <li>
            · A2UI catalogs need zod 3 here. <code>@copilotkit/a2ui-renderer@1.89.0</code>{" "}
            still depends on <code>zod ^3.25.75</code>, and the root has zod 4. The demo code
            lives under <code>src/a2ui/</code>, where <code>scripts/link-a2ui-zod.mjs</code>{" "}
            links the renderer&apos;s own zod 3.
          </li>
        </ul>
      </Callout>
    </>
  );
}
