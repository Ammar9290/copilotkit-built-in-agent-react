import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, KeyValue, Panel, TryIt } from "@/components/ui";

const DIR = "frontend/src/app/shared-state/_demos/shared-state-read-write";

const DOC_SEED = `import { useEffect } from "react";
import { useAgent } from "@copilotkit/react-core/v2";

function TodoApp() {
  const { agent } = useAgent();

  // Seed the state, so the agent sees the shape of a todo in its prompt
  useEffect(() => {
    if (!agent.state.todos) {
      agent.setState({ todos: [{ text: "Try the agent", done: false }] });
    }
  }, [agent]);

  // ...
}`;

const DOC_RUN_NOW = `const { copilotkit } = useCopilotKit();

agent.setState({ language: newLanguage });
agent.addMessage({
  id: crypto.randomUUID(),
  role: "user",
  content: \`the language has been updated to \${newLanguage}\`,
});
await copilotkit.runAgent({ agent });`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/shared-state" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          One state object that the page and the agent both own. The
          preferences form writes <code>state.preferences</code> with{" "}
          <code>agent.setState</code>. The agent writes <code>state.notes</code>{" "}
          with the two tools every config-mode <code>BuiltInAgent</code> gets (
          <code>AGUISendStateSnapshot</code>, <code>AGUISendStateDelta</code>).
          The page subscribes with{" "}
          <code>useAgent({"{ updates: [UseAgentUpdate.OnStateChanged] }"})</code>,
          so the notes card re-renders as soon as the agent writes.
        </p>
        <div className="mt-4">
          <KeyValue
            rows={[
              ["UI writes", "state.preferences: name, tone, language, interests"],
              ["Agent writes", "state.notes, via AGUISendStateDelta / AGUISendStateSnapshot"],
              ["Agent reads", "The whole state, added to its system prompt on each run (only when non-empty)"],
              ["Agent id", "shared-state-read-write (shared runtime)"],
            ]}
          />
        </div>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Remember that I prefer morning meetings and that I don't eat dairy.",
              "(type a name, set Language to Spanish, then) Say hi and introduce yourself.",
              "Suggest a weekend plan based on my interests.",
            ]}
            expect="After the first prompt, numbered entries (data-testid note-item) appear in the 'Agent Scratch pad' card without a reload. After you edit the form, the greeting uses your name and the language you chose, which shows the agent read what the form wrote. Clear empties the card."
            fail="The scratch pad stays on its dashed empty state (the agent never called a state tool). If the notes appear but the chat shows no reply for that turn, that is the maxSteps default of 1 described below, not a crash."
          />
        </div>
      </Panel>

      <Panel
        title="The demo (from the showcase source the page quotes)"
        description="Every sample on the page comes from src/app/demos/shared-state-read-write. The whole demo is copied unchanged, including its leaf _components."
      >
        <SourceCodeGroup
          files={[
            { file: `${DIR}/page.tsx` },
            { file: `${DIR}/notes-card.tsx` },
            { file: `${DIR}/preferences-card.tsx` },
            { file: `${DIR}/demo-layout.tsx` },
            { file: `${DIR}/suggestions.ts` },
          ]}
        />
      </Panel>

      <Panel
        title="The agent"
        description="The page's backend sample, registered under the demo's id on the shared runtime."
      >
        <SourceCodeGroup
          files={[
            { file: "frontend/src/copilotkit/groups/interactivity.ts", region: "shared-state-agent" },
            { file: "frontend/src/copilotkit/interactivity/shared-state-prompt.ts" },
          ]}
        />
      </Panel>

      <Callout tone="warn" title="Doc problems kept as published">
        <ul className="space-y-1.5">
          <li>
            · <strong><code>SYSTEM_PROMPT</code> is never defined.</strong> The
            agent sample passes <code>prompt: SYSTEM_PROMPT</code>, and the page
            never defines it. An undefined name would crash the shared runtime
            module, so the repo supplies a labelled stand-in prompt.
          </li>
          <li>
            · <strong>No <code>maxSteps</code>.</strong> BuiltInAgent defaults to
            one step, and a state write uses that step. A turn that writes notes
            therefore ends on the tool call: the card updates, but the chat often
            gets no reply. The sample is kept as published.
          </li>
          <li>
            · <strong>The demo&apos;s comments describe a different backend.</strong>{" "}
            They mention a <code>set_notes</code> tool and a{" "}
            <code>PreferencesInjectorMiddleware</code>. Those belong to the
            LangGraph reference agent and do not exist for the built-in agent.
            Here the agent writes notes with its built-in state tools and reads
            preferences from the state that the runtime puts in its prompt.
          </li>
          <li>
            · The <code>TodoApp</code> seeding sample and the demo both seed
            state on mount, because the agent only sees state that is
            non-empty. The 1.89.0 runtime source confirms this.
          </li>
        </ul>
      </Callout>

      <Panel
        title="Fragments on the page not wired into the demo"
        description="Shown for reference. The demo already covers seeding. The run-now fragment needs an agent in scope, and the page gives it no UI."
      >
        <div className="space-y-4">
          <CodeBlock code={DOC_SEED} filename="app/page.tsx (as published)" language="tsx" />
          <CodeBlock code={DOC_RUN_NOW} filename="Writing agent state: run immediately (as published)" language="tsx" />
        </div>
      </Panel>

      <Callout tone="info" title="Also in the showcase, not built here">
        The built-in-agent showcase also has <code>shared-state-read</code> (a
        recipe editor that only publishes state) and{" "}
        <code>shared-state-streaming</code>. This page quotes neither.
        Streaming is unavailable for this framework; see{" "}
        <a className="underline" href="/shared-state/streaming">
          State Streaming
        </a>
        .
      </Callout>

      <Panel title="Harness wrapper">
        <SourceCode file="frontend/src/app/shared-state/demo-chat/page.tsx" />
      </Panel>
    </>
  );
}
