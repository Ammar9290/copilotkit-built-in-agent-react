import { RouteHeader } from "@/components/route-header";
import { SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DOC_PY = `ui = input.forwarded_props["copilotkit"]["ui"]
catalog = ui["1.0"]["inlineCatalogs"][0]
system = f"{MY_PROMPT}\\n\\n{catalog['instructions']}\\n\\nComponents:\\n{json.dumps(catalog['components'])}"`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/components/markdown-mode" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          With <code>transport: &quot;markdown&quot;</code> the provider sends
          the agent a compact component schema and a writing guide as context,
          the runtime adds no tool, and the agent writes A2UI 1.0 operations
          one per line inside <code>```a2ui</code> fences in its reply. The
          chat renders each fence as a live surface while it streams, lifts
          prose out of it, updates a surface when a later fence reuses its id,
          and sends a fence tagged <code>target=&lt;id&gt;</code> to that page
          target. <code>sendContext: false</code> leaves prompt-building to the
          backend.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Give me a plan estimator with a seats slider and the monthly price",
              "Put three featured products in the featured area of the page",
              "[sendContext: false] Give me a plan estimator with a seats slider",
            ]}
            expect={
              <>
                1: text, then a card with a slider fading in component by
                component inside the same reply; dragging the slider updates the
                bound value. 2: the <code>featured</code> fallback text on the
                left is replaced. 3: no surface — the agent got no guide. Offline
                variant: <code>[data-testid=markdown-offline]</code> shows the
                text, a Seats slider at 10 and &quot;$290 / month&quot;, then the
                closing sentence.
              </>
            }
            fail="The fence shows as a raw JSON code block (markdown transport not on, or the fence is indented)."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/generative-ui/components/markdown-mode/demo-chat/providers.tsx" },
            { file: "frontend/src/app/generative-ui/components/markdown-mode/demo-chat/page.tsx" },
          ]}
        />
      </Panel>

      <Panel
        title="Backend prompt from the envelope — reference only"
        description="Python, for a backend that builds its own prompt with sendContext: false. This repo's agent is the TanStack built-in agent, so it is not run."
      >
        <CodeBlock code={DOC_PY} language="python" filename="as published" />
      </Panel>

      <Callout tone="warn" title="Discrepancies and harness changes">
        <ul className="space-y-1.5">
          <li>
            · The <code>app/providers.tsx</code> snippet is a bare JSX
            expression using <code>children</code>; wrapped in a component.
          </li>
          <li>
            · The offline variant (<code>MarkdownSurfaces</code> over the
            page&apos;s example reply) is harness code; the page only says the
            chat uses it on its own.
          </li>
          <li>
            · <code>includeCatalog</code>, the v1 <code>@copilotkit/react-ui</code>{" "}
            chat path and <code>examples/v2/a2ui-markdown</code> are not
            exercised.
          </li>
        </ul>
      </Callout>
    </>
  );
}
