import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

import { DroppedPlumbing, TanStackBreak } from "../_genui-main/notes";

const D = "frontend/src/app/generative-ui/hashbrown/_demo/declarative-hashbrown";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/hashbrown" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The same sales-dashboard scenario as JSON Render, but streamed.{" "}
          <code>HashBrownDashboard</code> creates a Hashbrown UI kit once: metric, pieChart,
          barChart, dealCard, Markdown. <code>HashBrownRenderMessage</code> goes in the{" "}
          <code>assistantMessage</code> slot. It runs <code>useJsonParser</code> over the
          partial <code>&#123; &quot;ui&quot;: [...] &#125;</code> message, so finished
          components render while the rest of the JSON is still arriving. Chart{" "}
          <code>data</code> arrives as a JSON string, and the wrappers parse it.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Show me the sales dashboard with metrics and a revenue chart",
              "Break down revenue by category as a pie chart",
            ]}
            expect="Components appear one by one during streaming: metric tiles first, then charts and/or deal cards [data-testid=hashbrown-deal-card]. No raw JSON shows in the bubble at any point."
            fail="A blank bubble that stays blank means the parser never matched the kit schema (check the agent emits { ui: [...] } with no fence). An error banner on send is the @tanstack/ai version break."
          />
        </div>
      </Panel>

      <TanStackBreak />

      <Panel title="Frontend (from the page's Code tab)">
        <SourceCodeGroup
          files={[
            { file: `${D}/page.tsx` },
            { file: `${D}/chat.tsx` },
            { file: `${D}/hashbrown-renderer.tsx` },
            { file: `${D}/metric-card.tsx` },
            { file: `${D}/charts/bar-chart.tsx` },
            { file: `${D}/charts/pie-chart.tsx` },
            { file: `${D}/charts/chart-config.ts` },
            { file: `${D}/types.ts` },
            { file: `${D}/suggestions.ts` },
          ]}
        />
      </Panel>

      <Panel title="Runtime and agent (from the Code tab)">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/api/copilotkit-declarative-hashbrown/route.ts" },
            { file: "frontend/src/copilotkit/genui-main/factory/byoc-hashbrown-factory.ts" },
          ]}
        />
      </Panel>

      <DroppedPlumbing />

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · <strong>Version:</strong> the page says the bundled demos pin{" "}
            <code>@hashbrownai/core</code> and <code>@hashbrownai/react</code> to{" "}
            <strong>0.5.0-beta.4</strong>. This repo has <strong>0.7.0</strong>. The demo
            typechecks against 0.7.0; streaming behaviour is not verified.
          </li>
          <li>
            · The agent id is <code>declarative-hashbrown-demo</code>, not the demo slug.
            Kept as published.
          </li>
        </ul>
      </Callout>

      <Panel title="Harness wrapper">
        <SourceCode file="frontend/src/app/generative-ui/hashbrown/demo-chat/page.tsx" />
      </Panel>
    </>
  );
}
