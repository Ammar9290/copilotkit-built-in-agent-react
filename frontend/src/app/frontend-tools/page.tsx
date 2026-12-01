import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DOC_USE_FRONTEND_TOOLS = `useFrontendTools(
  reports.map((report) => ({
    name: \`open_\${report.id}\`,
    description: \`Open the \${report.title} report\`,
    handler: async () => navigate(\`/reports/\${report.id}\`),
  })),
  [navigate],
);`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/frontend-tools" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          A tool whose handler lives in the browser. <code>useFrontendTool</code>{" "}
          registers <code>change_background</code> with a Zod schema; the tool
          definition rides along with each run, the model calls it, and the
          handler sets React state — the page background — and returns{" "}
          <code>{"{ status: \"success\" }"}</code> as the tool result. The
          runtime agent declares no tools of its own: in config mode{" "}
          <code>BuiltInAgent</code> merges forwarded tools automatically; in
          factory mode you pass <code>input.tools</code> to the model yourself.
        </p>
        <div className="mt-4 space-y-3">
          <TryIt
            prompts={[
              "Change the background to a blue gradient",
              "Make the background a sunset gradient.",
              "Set the background to black",
            ]}
            expect={
              <>
                The page behind the sidebar changes colour (the{" "}
                <code>[data-testid=&quot;frontend-tools-background&quot;]</code>{" "}
                element&apos;s <code>data-background-value</code> attribute
                changes from <code>#4f46e5</code>) and the agent confirms in
                chat. The three suggestion chips (Sunset / Forest / Cosmic
                theme) also trigger it.
              </>
            }
            fail="The agent describes a gradient in prose and nothing changes — the tool was not forwarded, or the model ignored it (see the prompt mismatch below)."
          />
          <TryIt
            prompts={[
              "Find my notes about project planning.",
              "Search my notes for anything related to auth.",
            ]}
            expect={
              <>
                On <code>/frontend-tools/demo-chat/async</code>: a{" "}
                <code>[data-testid=&quot;notes-card&quot;]</code> shows
                &ldquo;Querying local notes DB...&rdquo; for ~500 ms, then lists
                matches (keyword &ldquo;project planning&rdquo; → n1, n5; &ldquo;planning&rdquo; → n1, n2, n5, n7), and the agent
                summarizes them.
              </>
            }
            fail="No card, or a card stuck on 'Querying…' — the factory-mode agent did not forward input.tools, or the handler's result never returned."
          />
        </div>
      </Panel>

      <Panel
        title="The demo (embedded on the page as frontend-tools)"
        description="Copied byte-for-byte from the showcase. Mounts its own <CopilotKit agent=&quot;frontend_tools&quot;>."
      >
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/frontend-tools/_demo/frontend-tools-demo.tsx" },
            { file: "frontend/src/app/frontend-tools/_demo/background.tsx" },
            { file: "frontend/src/app/frontend-tools/_demo/suggestions.ts" },
            { file: "frontend/src/app/frontend-tools/demo-chat/page.tsx" },
          ]}
        />
      </Panel>

      <Panel
        title="The agents — both shapes from the page"
        description="Config mode backs frontend_tools; factory mode backs frontend-tools-async. Registered on the shared runtime."
      >
        <SourceCodeGroup
          files={[
            { file: "frontend/src/copilotkit/basics-more/frontend-tools-agents.ts" },
            { file: "frontend/src/copilotkit/basics-more/prompts.ts" },
            { file: "frontend/src/copilotkit/groups/basics-more.ts" },
          ]}
        />
      </Panel>

      <Panel
        title="Async handler + render (showcase frontend-tools-async)"
        description="Open /frontend-tools/demo-chat/async. Not embedded on this doc page; included as the async half of the same hook."
      >
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/frontend-tools/_demo/async/frontend-tools-async-demo.tsx" },
            { file: "frontend/src/app/frontend-tools/_demo/async/fake-notes-db.ts" },
          ]}
        />
      </Panel>

      <Panel
        title="Registering a list of tools — as published"
        description="useFrontendTools takes an array and diffs it each render. The sample references `reports` and `navigate`, which the page never defines, so it is shown, not run."
      >
        <CodeBlock code={DOC_USE_FRONTEND_TOOLS} language="tsx" />
      </Panel>

      <Callout tone="warn" title="Doc issues kept verbatim">
        <ul className="space-y-1.5">
          <li>
            · The page&apos;s <code>SYSTEM_PROMPT</code> (step 3) tells the
            model to call <code>render_bar_chart</code> — a tool from a chart
            demo. The demo on the same page registers{" "}
            <code>change_background</code>. The prompt is used as published on
            the <code>frontend_tools</code> agent, so the model is told about a
            tool that does not exist and nothing about the one that does.
          </li>
          <li>
            · Model id <code>openai:gpt-6-luna</code> /{" "}
            <code>openai(&quot;gpt-6-luna&quot;)</code> kept as published.
          </li>
          <li>
            · The showcase backs both agent ids with a TanStack test factory
            (aimock header forwarding, CVDIAG); that plumbing is dropped here in
            favour of the page&apos;s own two agent snippets.
          </li>
        </ul>
      </Callout>

      <Callout tone="info" title="Inspector">
        On localhost the Inspector (owned by the demo&apos;s own provider here)
        lists the tool and its schema under Inspect › Frontend Tools.
      </Callout>

      <Panel title="Runtime route">
        <SourceCode file="frontend/src/app/api/copilotkit/[[...slug]]/route.ts" />
      </Panel>
    </>
  );
}
