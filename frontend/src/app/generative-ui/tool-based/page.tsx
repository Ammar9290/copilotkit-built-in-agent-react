import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

import { DroppedPlumbing, TanStackBreak } from "../_genui-main/notes";

const DOC_HEADLESS = `import { CopilotChatToolCallsView } from "@copilotkit/react-core/v2";

<CopilotChatToolCallsView message={assistantMessage} messages={allMessages} />;`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/tool-based" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <code>useComponent</code> turns a React component into a frontend tool. Its Zod
          schema becomes the tool&apos;s parameters. When the model calls{" "}
          <code>render_bar_chart</code> or <code>render_pie_chart</code>, the chart renders
          in the chat with the arguments as props. There is no handler and no server step.
          The demo page has three modes. The first is the Code tab&apos;s demo and backend.
          The other two run the same hook against the two backends the prose prints: config
          mode, which merges forwarded tools by itself, and an AI SDK factory, which must
          pass <code>input.tools</code> itself.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Show me a bar chart of quarterly sales for Q1, Q2, Q3, Q4.",
              "Show me a pie chart of website traffic by source.",
            ]}
            expect="A chart card (title, subtitle, coloured bars or a donut with a legend) renders inside the reply on the first turn, with invented non-zero values. Prose config mode renders bar charts only. Its prompt names only render_bar_chart, and only that one is registered there. Prose factory mode has no system prompt, so the model may answer in prose instead. That is how the published sample behaves, not a wiring failure."
            fail="An empty card means the schema did not reach the model. A prose reply in Code-tab or config mode means the prompt is not reaching the model. An error banner in Code-tab mode is the @tanstack/ai version break (see below)."
          />
        </div>
      </Panel>

      <TanStackBreak />

      <Panel title="The demo (from the page's Code tab)">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/generative-ui/tool-based/_demo/gen-ui-tool-based/page.tsx" },
            { file: "frontend/src/app/generative-ui/tool-based/_demo/gen-ui-tool-based/bar-chart.tsx" },
            { file: "frontend/src/app/generative-ui/tool-based/_demo/gen-ui-tool-based/pie-chart.tsx" },
            { file: "frontend/src/app/generative-ui/tool-based/_demo/gen-ui-tool-based/suggestions.ts" },
          ]}
        />
      </Panel>

      <Panel
        title="Code-tab backend"
        description="The Code tab's route.ts maps gen-ui-tool-based to createBuiltInAgent({ systemPrompt: GEN_UI_TOOL_BASED_PROMPT }). That agent is registered on the shared runtime."
      >
        <SourceCodeGroup
          files={[
            { file: "frontend/src/copilotkit/groups/genui-main.ts" },
            { file: "frontend/src/copilotkit/genui-main/factory/demo-prompts.ts" },
            { file: "frontend/src/copilotkit/genui-main/factory/tanstack-factory.ts" },
          ]}
        />
      </Panel>

      <Panel
        title="Prose backends (config mode, factory mode, prompt)"
        description="Verbatim from the page's three backend steps, collected in one file."
      >
        <SourceCode file="frontend/src/copilotkit/genui-main/tool-based-prose.ts" />
      </Panel>

      <Panel title="Harness wrapper" description="The mode switch, plus the chat the prose modes use. Not on the doc page.">
        <SourceCode file="frontend/src/app/generative-ui/tool-based/demo-chat/page.tsx" />
      </Panel>

      <Panel
        title="Rendering in a headless chat"
        description="Published as a fragment: assistantMessage and allMessages come from a headless chat the page doesn't build. Shown here, not run."
      >
        <CodeBlock code={DOC_HEADLESS} language="tsx" filename="as published" />
      </Panel>

      <DroppedPlumbing />

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · The prose prompt names only <code>render_bar_chart</code>. The Code-tab demo also
            registers <code>render_pie_chart</code>, and its prompt (
            <code>GEN_UI_TOOL_BASED_PROMPT</code>) covers both.
          </li>
          <li>
            · The prose factory sample has no system prompt. The page itself says a model with
            no instruction about the tool will answer in prose.
          </li>
          <li>
            · Both prose snippets use the model id <code>gpt-6-luna</code>, and so do the
            showcase factories. Kept as published.
          </li>
          <li>
            · <code>/generative-ui</code> (the sidebar&apos;s Overview) redirects here and
            serves the same markdown.
          </li>
          <li>
            · <code>server-tools.ts</code> and <code>tanstack-factory.ts</code> also fail tsc
            under the installed @tanstack/ai: <code>roll_d20</code>&apos;s defaulted{" "}
            <code>sides</code> is typed <code>number | undefined</code>, and{" "}
            <code>serverToolNames.has(t.name)</code> takes only literal tool names. These are
            type-level only.
          </li>
        </ul>
      </Callout>
    </>
  );
}
