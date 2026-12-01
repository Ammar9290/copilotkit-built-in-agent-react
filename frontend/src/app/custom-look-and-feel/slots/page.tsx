import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

import { SharedRuntimeAgents, TanStackBreakCallout } from "../../prebuilt-components/_notes";

const DIR = "frontend/src/app/custom-look-and-feel/slots/_demo";

export default function Page() {
  return (
    <>
      <RouteHeader path="/custom-look-and-feel/slots" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The slot system as a map. The showcase&apos;s &ldquo;slot atlas&rdquo; overrides
          thirteen slots on one <code>&lt;CopilotChat&gt;</code> — welcome screen, text area, send
          button, disclaimer, add-menu button, assistant / user / reasoning messages, cursor,
          suggestion container and pill, scroll-to-bottom button, feather — and wraps each one in
          a dashed, colour-coded marker that names its slot path on hover. Overrides go through a
          small <code>makeSlotOverride</code> cast helper; <code>input.toolsMenu</code> is seeded
          so the add-menu slot has something to show.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["(before sending) hover the welcome card and the input pieces", "Tell me a joke", "Scroll up in a long reply, then use the scroll-to-bottom button"]}
            expect="Every region of the chat is outlined and labelled on hover with its slot path (e.g. WelcomeScreen, Input.TextArea, Input.Disclaimer); the MessageView.UserMessage and MessageView.AssistantMessage markers appear around the new messages and the disclaimer marker stays."
            fail="A plain, un-outlined chat — the overrides did not apply."
          />
        </div>
      </Panel>

      <TanStackBreakCallout />

      <Panel title="The demo, as embedded" description="page.tsx and slot-wrappers.tsx are the Code tab's files; the rest are their local imports.">
        <SourceCodeGroup
          files={[
            { file: `${DIR}/chat-slots/page.tsx` },
            { file: `${DIR}/chat-slots/slot-wrappers.tsx` },
            { file: `${DIR}/chat-slots/slot-marker.tsx` },
            { file: `${DIR}/chat-slots/suggestions.ts` },
            { file: `${DIR}/_shared/slot-override.ts` },
          ]}
        />
      </Panel>

      <Panel
        title="The page's three teaching extracts"
        description="slot-overrides.snippet.tsx — what the page's Welcome / Assistant message / Disclaimer sections quote. Not rendered (it declares its components)."
      >
        <SourceCode file={`${DIR}/chat-slots/slot-overrides.snippet.tsx`} />
      </Panel>

      <SharedRuntimeAgents />

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · The page titles its three extracts <code>src/app/demos/chat-slots/slot-overrides.tsx</code>;
            the file in the showcase is <code>slot-overrides.snippet.tsx</code>, a docs-only file
            that is never imported. Each section re-quotes the same growing prefix of it rather
            than one region each.
          </li>
          <li>
            · The generic samples (Tailwind string, props object, <code>CustomMessageView</code>,
            nested <code>toolbar</code>/<code>copyButton</code>, <code>CustomToolCallsView</code>)
            reference components the page never defines (<code>CustomToolbar</code>,{" "}
            <code>CustomCopyButton</code>, <code>CustomUserMessage</code>) and are covered by the
            atlas demo, so they are not mounted separately.
          </li>
          <li>
            · The demo uses shadcn token classes (<code>bg-background</code>,{" "}
            <code>border-border/60</code>, <code>bg-card</code>) that this repo&apos;s Tailwind
            theme does not define.
          </li>
        </ul>
      </Callout>
    </>
  );
}
