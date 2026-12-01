import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

const DIR = "frontend/src/app/shared-state/_demos/readonly-state-agent-context";

export default function Page() {
  return (
    <>
      <RouteHeader path="/shared-state/agent-readonly" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          A channel that only runs from the UI to the agent. Three{" "}
          <code>useAgentContext</code> calls publish the user&apos;s name,
          timezone and recent activity. The built-in agent adds each entry to
          its system prompt on every run under a &ldquo;Context from the
          application&rdquo; heading. The agent has no setter and no tool for
          these values. Values that are not strings arrive as JSON text.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "What is my name?",
              "(change the name field, then ask again) What is my name?",
              "Based on my recent activity, what should I try next?",
            ]}
            expect="The popup (open by default) answers 'Atai'. After you edit the name, the answer follows the new value. The activity answer mentions the checked activities only. Inspector › Context lists the three entries."
            fail="The agent says it does not know your name. The context never reached the run: check that the popup targets readonly-state-agent-context inside the demo's own provider."
          />
        </div>
      </Panel>

      <Panel
        title="The demo (from the page's Code tab)"
        description="Copied unchanged, including the suggestions hook and leaf _components."
      >
        <SourceCodeGroup
          files={[
            { file: `${DIR}/page.tsx` },
            { file: `${DIR}/demo-layout.tsx` },
            { file: `${DIR}/suggestions.ts` },
          ]}
        />
      </Panel>

      <Panel title="The agent">
        <SourceCode file="frontend/src/copilotkit/groups/interactivity.ts" region="plain-agents" />
      </Panel>

      <Callout tone="info" title="Backend">
        The page publishes no built-in-agent backend. In the showcase, the id
        maps to an unpublished factory driven by test fixtures. Here it is the
        Quickstart&apos;s config-mode agent, which adds{" "}
        <code>input.context</code> to the system prompt by itself (confirmed in
        the 1.89.0 runtime source).
      </Callout>

      <Panel title="Harness wrapper">
        <SourceCode file="frontend/src/app/shared-state/agent-readonly/demo-chat/page.tsx" />
      </Panel>
    </>
  );
}
