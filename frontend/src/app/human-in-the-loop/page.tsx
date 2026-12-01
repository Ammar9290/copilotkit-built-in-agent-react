import Link from "next/link";

import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, KeyValue, Panel, TryIt } from "@/components/ui";

const DIR = "frontend/src/app/human-in-the-loop/_demos/hitl-in-chat";

export default function Page() {
  return (
    <>
      <RouteHeader path="/human-in-the-loop" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The tool-based HITL pattern. <code>useHumanInTheLoop</code> registers{" "}
          <code>book_call</code> as a frontend tool with a <code>render</code>.
          When the model calls it, the run pauses on a time-picker card in the
          chat. The user&apos;s pick, or a cancellation, goes back to the model
          as the tool result, and the conversation continues from there.
        </p>
        <div className="mt-4">
          <KeyValue
            rows={[
              ["Pattern 1", "useHumanInTheLoop: the model decides to pause. Built here."],
              [
                "Pattern 2",
                <>
                  useInterrupt: agent code pauses. The page says it is unavailable
                  on the built-in agent. See{" "}
                  <Link className="underline" href="/human-in-the-loop/useInterrupt">
                    Pausing the Agent for Input
                  </Link>
                  .
                </>,
              ],
            ]}
          />
        </div>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Please book an intro call with the sales team to discuss pricing.",
              "Schedule a 1:1 with Alice next week to review Q2 goals.",
            ]}
            expect="A 'Book a call' card (data-testid time-picker-card) appears with the topic, the attendee and four slot buttons, and the chat waits. Click a slot: the card becomes 'Booked for …' (time-picker-picked) and the agent confirms that time. Click 'None of these work': 'Cancelled — no time picked.' and the agent acknowledges it."
            fail="The agent replies in prose with no card (book_call never reached the model), or the card renders with disabled buttons (the tool call never reached the executing state)."
          />
        </div>
      </Panel>

      <Panel title="The demo (from the page's Code tab)">
        <SourceCodeGroup
          files={[{ file: `${DIR}/page.tsx` }, { file: `${DIR}/time-picker-card.tsx` }]}
        />
      </Panel>

      <Panel title="The agent">
        <SourceCode file="frontend/src/copilotkit/groups/interactivity.ts" region="plain-agents" />
      </Panel>

      <Callout tone="info" title="Notes">
        <ul className="space-y-1.5">
          <li>
            · The page publishes no backend. A config-mode BuiltInAgent forwards
            the page&apos;s frontend tools to the model without extra setup, so{" "}
            <code>hitl-in-chat</code> is the Quickstart agent config.
          </li>
          <li>
            · <code>DEFAULT_SLOTS</code> are hard-coded April 2026 dates, as
            published. They are past dates now. The agent may say so, but the
            flow still works.
          </li>
          <li>
            · The page also embeds the <code>gen-ui-interrupt</code> demo under
            Pattern 2. That demo is mounted on the useInterrupt route.
          </li>
        </ul>
      </Callout>

      <Panel title="Harness wrapper">
        <SourceCode file="frontend/src/app/human-in-the-loop/demo-chat/page.tsx" />
      </Panel>
    </>
  );
}
