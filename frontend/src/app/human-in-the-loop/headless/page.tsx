import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

export default function Page() {
  return (
    <>
      <RouteHeader path="/human-in-the-loop/headless" />

      <Callout tone="warn" title="Not available on this framework, per the page itself">
        A headless interrupt needs an agent that emits an interrupt and can
        resume. The page says interrupts are temporarily unavailable on the
        Built-in Agent and points to <code>useHumanInTheLoop</code> instead. The
        embedded <code>interrupt-headless</code> demo is mounted verbatim. It
        listens for a LangGraph-style <code>on_interrupt</code> custom event
        that this backend never sends.
      </Callout>

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          A <code>useInterrupt</code> equivalent built by hand.{" "}
          <code>useHeadlessInterrupt</code> subscribes to the agent, buffers an{" "}
          <code>on_interrupt</code> event, and shows it once the run finalizes.
          It resumes with{" "}
          <code>copilotkit.runAgent({"{ forwardedProps: { command: { resume } } }"})</code>.
          The picker is a popup in the left app pane, not inside the chat.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["Book an intro call with the sales team to discuss pricing."]}
            expect="Expected on this backend: the chat replies in text and the left pane stays on 'Nothing scheduled yet' (data-testid interrupt-headless-empty). A popup (interrupt-headless-popup) would mean the backend started emitting interrupts."
            fail="The page crashes, or the chat errors instead of replying."
          />
        </div>
      </Panel>

      <Panel title="The demo (from the page's Code tab)">
        <SourceCode file="frontend/src/app/human-in-the-loop/_demos/interrupt-headless/page.tsx" />
      </Panel>

      <Callout tone="info" title="Notes">
        <ul className="space-y-1.5">
          <li>
            · The page&apos;s markdown has no code of its own. Everything comes
            from the demo&apos;s Code tab.
          </li>
          <li>
            · Even if the built-in agent emitted standard interrupts (its 1.89.0
            runtime has the plumbing; see the useInterrupt route), this demo
            would still not react. It only listens for the{" "}
            <code>on_interrupt</code> custom event, and it resumes through{" "}
            <code>forwardedProps.command</code>, not <code>input.resume</code>.
          </li>
        </ul>
      </Callout>

      <Panel title="Harness wrapper">
        <SourceCode file="frontend/src/app/human-in-the-loop/headless/demo-chat/page.tsx" />
      </Panel>
    </>
  );
}
