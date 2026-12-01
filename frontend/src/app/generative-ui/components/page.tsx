import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, KeyValue, Panel, TryIt } from "@/components/ui";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/components" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The agent answers with real React components instead of text. The
          provider gets a catalog (here the bundled <code>standardUI</code>);
          when a run carries a non-empty catalog, the runtime adds a{" "}
          <code>render_ui</code> tool and a guide to that run on its own. The
          agent is a <code>BuiltInAgent</code> in TanStack factory mode, which
          must pass the run&apos;s <code>tools</code> and{" "}
          <code>systemPrompts</code> through to the model, or nothing renders.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Compare the Starter, Team, and Enterprise plans in a table",
              "add a column for support",
            ]}
            expect={
              <>
                A table fills in inside the assistant&apos;s reply while it
                streams (DOM: an element with class <code>a2ui-surface</code>{" "}
                containing a <code>table</code>). The follow-up changes the same
                table in place, adding a Support column.
              </>
            }
            fail="Only a markdown table or plain text: the run reached the model without render_ui — check the runtime forwards `tools` and `systemPrompts`. An error banner: OPENAI_API_KEY missing, or the model id gpt-6-luna is not available on your key."
          />
        </div>
      </Panel>

      <Panel title="The demo" description="Provider and page as published (React tab, Next.js).">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/generative-ui/components/demo-chat/providers.tsx" },
            { file: "frontend/src/app/generative-ui/components/demo-chat/doc-page.tsx" },
            { file: "frontend/src/app/generative-ui/components/demo-chat/page.tsx" },
          ]}
          note={
            <>
              Only change: <code>runtimeUrl</code> points at{" "}
              <code>/api/copilotkit-genui-components</code> instead of{" "}
              <code>/api/copilotkit</code>, which in this repo serves the
              Quickstart agent.
            </>
          }
        />
      </Panel>

      <Panel
        title="The runtime and agent"
        description="Step 2 (React tab), verbatim apart from basePath. Every demo in this section talks to this route."
      >
        <SourceCode file="frontend/src/app/api/copilotkit-genui-components/[[...slug]]/route.ts" />
      </Panel>

      <Callout tone="warn" title="Doc bug kept as published — every agent run in this section is expected to fail">
        <p>
          <code>chat({"{ … }"})</code> in the published factory does not pass{" "}
          <code>threadId</code>. <code>@tanstack/ai</code> 1.0.1 types it as
          required (TS2345 &quot;Property &apos;threadId&apos; is
          missing&quot;) and, at runtime, <code>chat()</code> throws{" "}
          <code>chat() needs a threadId. Pass a non-empty string…</code> before
          calling the model. The code is left as published, so the chat shows a
          run error instead of a reply. The one-line fix would be{" "}
          <code>threadId: input.threadId</code> in the <code>chat()</code>{" "}
          options. Model id <code>gpt-6-luna</code> is used as published. The
          Standard catalog gallery, the Catalogs export and the Markdown mode
          offline variant do not run the agent and are unaffected.
        </p>
      </Callout>

      <Panel title="Where to look when nothing renders">
        <KeyValue
          rows={[
            ["Inspector", "Inspect › Generative UI: Catalog, Surfaces, Prompt tabs (the doc's troubleshooting table)."],
            ["No generative UI", "The provider has no generativeUI config."],
            ["Empty surface", "Surfaces tab › Rejected operations gives the reason per dropped operation."],
            ["Wrong values", "Surfaces tab shows each component with the props the agent sent."],
          ]}
        />
      </Panel>

      <Callout tone="info" title="Not implemented here">
        <p>
          The Angular, React Native and Vue tabs (a standalone Node runtime on
          port 8200, <code>@copilotkit/angular</code>,{" "}
          <code>@copilotkit/react-native</code>, <code>@copilotkit/vue</code>)
          are out of scope for this React harness. The linked example{" "}
          <code>examples/v2/generative-ui-shop</code> is not vendored; the
          Surfaces route reproduces its &quot;chat changes the page&quot; idea
          from that page&apos;s own code.
        </p>
      </Callout>
    </>
  );
}
