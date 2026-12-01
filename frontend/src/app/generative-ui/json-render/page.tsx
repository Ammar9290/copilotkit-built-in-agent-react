import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

import { DroppedPlumbing, TanStackBreak } from "../_genui-main/notes";

const D = "frontend/src/app/generative-ui/json-render/_demo/declarative-json-render";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/json-render" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The agent replies with a single <code>&#123; root, elements &#125;</code> JSON
          object, not prose. A custom <code>assistantMessage</code> slot parses it. The
          parser tolerates a preamble or a code fence and allowlists component types. The
          slot renders the spec through a <code>@json-render/react</code> registry built from
          a Zod catalog: MetricCard, BarChart, PieChart. Until a spec parses, the slot falls
          back to the normal assistant message.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Show me the sales dashboard with metrics and a revenue chart",
              "Break down revenue by category as a pie chart",
              "Show me monthly expenses as a bar chart",
            ]}
            expect="Instead of text, the reply is a rendered tree [data-testid=json-render-root] with a MetricCard [metric-card] (value plus trend [metric-trend]) and a Recharts bar or pie chart inside it."
            fail="Raw JSON in the bubble means parseSpec rejected the output (unknown type or bad shape). An error banner on send is the @tanstack/ai version break."
          />
        </div>
      </Panel>

      <TanStackBreak />

      <Panel title="Frontend (from the page's Code tab)">
        <SourceCodeGroup
          files={[
            { file: `${D}/page.tsx` },
            { file: `${D}/chat.tsx` },
            { file: `${D}/json-render-renderer.tsx` },
            { file: `${D}/catalog.ts` },
            { file: `${D}/registry.tsx` },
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
            { file: "frontend/src/app/api/copilotkit-declarative-json-render/route.ts" },
            { file: "frontend/src/copilotkit/genui-main/factory/byoc-json-render-factory.ts" },
          ]}
        />
      </Panel>

      <DroppedPlumbing />

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · <strong>Version:</strong> the page says the demos use{" "}
            <code>@json-render/react</code> and <code>@json-render/core</code>{" "}
            <strong>0.18.0</strong> (the showcase pins the same). This repo has{" "}
            <strong>0.21.3</strong>. The demo typechecks against 0.21.3, but runtime behaviour
            on 0.21.3 is not verified against the doc.
          </li>
          <li>
            · The page mentions a <code>zod4</code> package alias for demos that also use zod
            3. The showcase actually aliases <code>zod-v3</code> and imports plain{" "}
            <code>zod</code> (v4) here. That works as-is, since the root zod is 4.
          </li>
          <li>
            · The doc&apos;s <code>parseSpec</code> doesn&apos;t validate props against the Zod
            schemas at runtime (the page says so itself).
          </li>
        </ul>
      </Callout>

      <Panel title="Harness wrapper">
        <SourceCode file="frontend/src/app/generative-ui/json-render/demo-chat/page.tsx" />
      </Panel>
    </>
  );
}
