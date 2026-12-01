import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

import { SharedRuntimeAgents, TanStackBreakCallout } from "../_notes";

export default function Page() {
  return (
    <>
      <RouteHeader path="/prebuilt-components/popup" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <code>&lt;CopilotPopup&gt;</code>: a launcher bubble in the corner that opens an
          overlay chat window without changing the page layout underneath. The demo opens it on
          load (<code>defaultOpen</code>), targets the <code>prebuilt-popup</code> agent, and
          swaps the input placeholder through <code>labels.chatInputPlaceholder</code>.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["Say hi (suggestion pill)", "Write me a quick limerick.", "Close the popup with the bubble, then reopen it"]}
            expect="The popup is open on load over the “Popup demo” content, its input reads “Ask the popup anything...”, and the pills Say hi / Limerick / Is 17 prime? are shown."
            fail="The placeholder is the default one, the popup starts closed, or sends fail with a run error (see the known break)."
          />
        </div>
      </Panel>

      <TanStackBreakCallout />

      <Panel title="The demo, as embedded on the page" description="The showcase's prebuilt-popup demo, copied unchanged.">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/prebuilt-components/popup/_demo/prebuilt-popup/page.tsx" },
            { file: "frontend/src/app/prebuilt-components/popup/_demo/prebuilt-popup/main-content.tsx" },
            { file: "frontend/src/app/prebuilt-components/popup/_demo/prebuilt-popup/suggestions-mount.tsx" },
            { file: "frontend/src/app/prebuilt-components/popup/_demo/prebuilt-popup/suggestions.ts" },
          ]}
        />
      </Panel>

      <Panel title="The agent factory" description="Same generic TanStack factory as the sidebar demo.">
        <SourceCode file="frontend/src/copilotkit/chat/tanstack-factory.ts" />
      </Panel>

      <SharedRuntimeAgents />

      <Callout tone="info" title="Doc notes">
        <ul className="space-y-1.5">
          <li>
            · The page lists the same wrapper props as the sidebar: <code>defaultOpen</code>,{" "}
            <code>open</code>/<code>onOpenChange</code>, <code>agentId</code>, <code>labels</code>,{" "}
            <code>header</code>, <code>toggleButton</code>.
          </li>
          <li>
            · The Code tab embeds <code>src/lib/factory/tanstack-factory.ts</code>; the showcase
            route registers <code>prebuilt-popup: createBuiltInAgent()</code>.
          </li>
        </ul>
      </Callout>
    </>
  );
}
