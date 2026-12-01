import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

import { AlsoTry, DroppedPlumbing, TanStackBreak } from "../_genui-main/notes";

const DOC_GROUPING = `useDefaultRenderTool({ render: MyToolRow, group: true });

// "grouped" (default) | "line" | "stacked" | "turn" | "separate"
<CopilotChat messageView={{ toolCallDisplay: "line" }} />

// ToolTimeline: your component, given the group's \`calls\` and a \`renderCall\` function
<CopilotChat
  messageView={{
    assistantMessage: { toolCallsView: { group: ToolTimeline } },
  }}
/>`;

const D = "frontend/src/app/generative-ui/tool-rendering/_demo";
const X = "frontend/src/app/generative-ui/tool-rendering/_doc-example";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/tool-rendering" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The page builds up tool rendering in three steps, one embedded demo per step.
          First, <code>useDefaultRenderTool()</code> with no arguments installs the
          built-in status card as the <code>*</code> wildcard. Next, the same hook with a{" "}
          <code>render</code> function swaps in a branded catch-all. Finally,{" "}
          <code>useRenderTool</code> registers per-tool cards (<code>get_weather</code>,{" "}
          <code>search_flights</code>, <code>get_stock_price</code>, <code>roll_d20</code>),
          and the catch-all handles every other tool. The tools are mock backend tools in
          the showcase factory. Each card gets the call&apos;s <code>parameters</code>, a live{" "}
          <code>status</code>, and the <code>result</code> string once the tool returns.
        </p>
        <div className="mt-4 space-y-3">
          <TryIt
            prompts={[
              "What's the weather in Tokyo?",
              "Find flights from SFO to JFK",
              "Roll a d20 and check the price of AAPL",
            ]}
            expect="Primary demo: a WeatherCard, a FlightListCard (3 mock flights: United, Delta, JetBlue), a StockCard, or a D20Card renders in the reply. Each shows a loading state, then the values from the result. Any other tool (e.g. 'write a haiku about rain') renders as the catch-all card [data-testid=custom-wildcard-card] with the status pill going streaming → running → done. Default-catchall demo: every call shows CopilotKit's built-in card, and consecutive calls group into 'Used N tools'."
            fail="Only the assistant's text summary and no card means no renderer matched the tool name. An error banner on send is the @tanstack/ai version break (below)."
          />
          <AlsoTry
            links={[
              { href: "/generative-ui/tool-rendering/demo-chat", label: "tool-rendering (primary)" },
              { href: "/generative-ui/tool-rendering/demo-chat/default-catchall", label: "tool-rendering-default-catchall" },
              { href: "/generative-ui/tool-rendering/demo-chat/custom-catchall", label: "tool-rendering-custom-catchall" },
            ]}
          />
        </div>
      </Panel>

      <TanStackBreak />

      <Panel title="Demo 1: default catch-all (tool-rendering-default-catchall)">
        <SourceCodeGroup
          files={[
            { file: `${D}/tool-rendering-default-catchall/page.tsx` },
            { file: `${D}/tool-rendering-default-catchall/suggestions.ts` },
          ]}
          note="The demo's _components/ folder (badge, card, shadcn-catchall-renderer) is copied from the showcase. This page doesn't import any of it."
        />
      </Panel>

      <Panel title="Demo 2: custom catch-all (tool-rendering-custom-catchall)">
        <SourceCodeGroup
          files={[
            { file: `${D}/tool-rendering-custom-catchall/page.tsx` },
            { file: `${D}/tool-rendering-custom-catchall/custom-catchall-renderer.tsx` },
            { file: `${D}/tool-rendering-custom-catchall/_components/card.tsx` },
            { file: `${D}/tool-rendering-custom-catchall/_components/badge.tsx` },
          ]}
        />
      </Panel>

      <Panel title="Demo 3: per-tool renderers + catch-all (tool-rendering)">
        <SourceCodeGroup
          files={[
            { file: `${D}/tool-rendering/page.tsx` },
            { file: `${D}/tool-rendering/weather-card.tsx` },
            { file: `${D}/tool-rendering/flight-list-card.tsx` },
            { file: `${D}/tool-rendering/stock-card.tsx` },
            { file: `${D}/tool-rendering/d20-card.tsx` },
            { file: `${D}/_shared/parse-json-result.ts` },
          ]}
        />
      </Panel>

      <Panel
        title="Backend: the Code tab's mock tools"
        description="All three demo agent ids map to createBuiltInAgent() on the shared runtime. The tools come from server-tools.ts."
      >
        <SourceCodeGroup
          files={[
            { file: "frontend/src/copilotkit/genui-main/factory/server-tools.ts" },
            { file: "frontend/src/copilotkit/groups/genui-main.ts" },
          ]}
        />
      </Panel>

      <Panel
        title="The page's docs-only example (shown, not run)"
        description="Written to disk verbatim so it gets typechecked. Its page.tsx targets agent 'default', and the Quickstart agent has no get_weather or search_flights tool, so it isn't mounted."
      >
        <SourceCodeGroup
          files={[
            { file: `${X}/components/weather-card.tsx` },
            { file: `${X}/components/flight-list-card.tsx` },
            { file: `${X}/lib/parse-json-result.ts` },
            { file: `${X}/app/tool-renderers.tsx` },
            { file: `${X}/app/page.tsx` },
          ]}
        />
      </Panel>

      <Panel title="Grouping tool calls (fragments, shown)" description="The toolCallDisplay modes and the group slot. MyToolRow and ToolTimeline are not published.">
        <CodeBlock code={DOC_GROUPING} language="tsx" filename="page.tsx — as published" />
      </Panel>

      <DroppedPlumbing />

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · <strong>The backend snippet doesn&apos;t match the renderer.</strong> The section
            on the backend tool shows <code>weatherTool</code>, named <code>weather</code>,
            returning <code>tempF</code> / <code>condition</code>. The renderers listen for{" "}
            <code>get_weather</code> and read <code>temperature</code> / <code>conditions</code>.
            The matching tool is <code>getWeatherTool</code>, further down the same{" "}
            <code>server-tools.ts</code>. Following the snippet alone, no card renders.
          </li>
          <li>
            · The <code>tool-rendering-reasoning-chain</code> demo appears only in the
            page&apos;s global demo list, not on this page. Not built here.
          </li>
          <li>
            · The grouping section links to Storybook stories and to{" "}
            <code>/reference/components/CopilotChatToolCallGroup</code>. Neither has an example
            this harness can run.
          </li>
        </ul>
      </Callout>

      <Panel title="Harness wrapper (primary demo)">
        <SourceCode file="frontend/src/app/generative-ui/tool-rendering/demo-chat/page.tsx" />
      </Panel>
    </>
  );
}
