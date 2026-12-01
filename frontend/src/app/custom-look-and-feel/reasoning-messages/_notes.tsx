import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

import { SharedRuntimeAgents, TanStackBreakCallout } from "../../prebuilt-components/_notes";

const DIR = "frontend/src/app/custom-look-and-feel/reasoning-messages/_demo";

/** Shared by Reasoning Messages and Reasoning — both embed the same two showcase demos. */
export function ReasoningDemoNotes() {
  return (
    <>
      <div>
        <TryIt
          prompts={[
            "Show reasoning (suggestion pill): Explain step by step why the sky appears blue during the day but red at sunset.",
          ]}
          expect="Default tab: a reasoning card reading “Thinking…” with a pulsing dot streams first, then collapses to “Thought for N seconds” above the answer. Custom tab: an inline banner with a “REASONING” pill (data-testid reasoning-block) shows the italic reasoning text, labelled “Thinking…” while streaming and “Agent reasoning” after."
          fail="The answer arrives with no reasoning card/banner (no reasoning summary was streamed), or the run errors (see the known break)."
        />
      </div>

      <TanStackBreakCallout />

      <Panel title="The demos, as embedded" description="The showcase's reasoning-default and reasoning-custom demos, unchanged.">
        <SourceCodeGroup
          files={[
            { file: `${DIR}/reasoning-default/page.tsx` },
            { file: `${DIR}/reasoning-default/suggestions.ts` },
            { file: `${DIR}/reasoning-custom/page.tsx` },
            { file: `${DIR}/reasoning-custom/reasoning-block.tsx` },
            { file: `${DIR}/reasoning-custom/suggestions.ts` },
          ]}
        />
      </Panel>

      <Panel
        title="The agent factory (Code tab: src/lib/factory/reasoning-factory.ts)"
        description="A custom-type BuiltInAgent: TanStack chat() on the Responses API with reasoning effort high / summary auto, and a converter that maps the thinking STEP chunks to REASONING_MESSAGE_* events."
      >
        <SourceCode file="frontend/src/copilotkit/chat/reasoning-factory.ts" />
      </Panel>

      <SharedRuntimeAgents />

      <Callout tone="info" title="Shared notes">
        <ul className="space-y-1.5">
          <li>
            · The demos say <code>runtimeUrl=&quot;/api/copilotkit&quot;</code> with agents{" "}
            <code>reasoning-default</code> / <code>reasoning-custom</code>, matching the showcase&apos;s
            main route. The showcase&apos;s separate <code>/api/copilotkit-reasoning</code> route
            registers different ids (<code>agentic-chat-reasoning</code>, …) that no embedded demo
            uses, so it is not reproduced.
          </li>
          <li>
            · Model and effort read <code>REASONING_MODEL</code> (default{" "}
            <code>gpt-6-luna</code>) and <code>REASONING_EFFORT</code> (default <code>high</code>)
            from the environment.
          </li>
          <li>
            · Each demo mounts its own <code>&lt;CopilotKit&gt;</code>; the demo route shows one at
            a time in tabs so only one provider (and one Inspector) is live.
          </li>
        </ul>
      </Callout>
    </>
  );
}
