import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

import { ReasoningDemoNotes } from "./_notes";

export default function Page() {
  return (
    <>
      <RouteHeader path="/custom-look-and-feel/reasoning-messages" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          How reasoning (&ldquo;thinking&rdquo;) messages look in the chat and the three levels of
          control over them: the zero-config card, swapping its <code>header</code> /{" "}
          <code>contentView</code> sub-slots, replacing the whole{" "}
          <code>reasoningMessage</code> slot with your own component, and the render-prop form of{" "}
          <code>CopilotChatReasoningMessage</code> that lets you rearrange its pre-rendered parts.
          The demo route has four tabs: the two showcase demos, then the page&apos;s sub-slot and
          render-prop samples.
        </p>
        <div className="mt-4">
          <ReasoningDemoNotes />
        </div>
      </Panel>

      <Panel
        title="The page's inline samples"
        description="Tabs 3 and 4 of the demo route. They run under the root provider with agentId=&quot;reasoning-default&quot; added."
      >
        <div className="space-y-4">
          <TryIt
            prompts={["Tab “header + contentView”: ask the sky question again"]}
            expect="The card header shows 🧠 and “Thinking…” while streaming, then 💡 “Thought for N seconds” with a Show/Hide toggle; the reasoning text is grey monospace with a blinking ▊ while streaming."
          />
          <TryIt
            prompts={["Tab “render-prop layout”: ask the sky question again"]}
            expect="The default header and toggle sit inside a yellow-tinted rounded box."
          />
          <SourceCode file="frontend/src/app/custom-look-and-feel/reasoning-messages/_demo/doc-snippets.tsx" />
        </div>
      </Panel>

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · The sub-slot and render-prop samples pass no <code>agentId</code>; on the root
            provider that is the Quickstart <code>default</code> agent, which streams no reasoning.
            The harness adds <code>agentId=&quot;reasoning-default&quot;</code> so there is
            something to render.
          </li>
          <li>
            · The header table lists <code>elapsedSeconds</code> and <code>onClick</code>; the
            sample&apos;s <code>CustomHeader</code> forwards them through <code>...props</code> onto
            the <code>&lt;button&gt;</code>, so <code>elapsedSeconds</code> may surface as an
            unknown-DOM-attribute warning.
          </li>
        </ul>
      </Callout>
    </>
  );
}
