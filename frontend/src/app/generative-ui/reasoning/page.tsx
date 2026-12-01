import { RouteHeader } from "@/components/route-header";
import { Callout, Panel } from "@/components/ui";

import { ReasoningDemoNotes } from "@/app/custom-look-and-feel/reasoning-messages/_notes";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/reasoning" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Reasoning as a first-class message type: when the agent streams{" "}
          <code>REASONING_MESSAGE_*</code> events, the chat renders them inline. This page leads
          with the custom <code>ReasoningBlock</code> passed to{" "}
          <code>messageView.reasoningMessage</code>, then shows the built-in{" "}
          <code>CopilotChatReasoningMessage</code> card for comparison. The demo route opens on
          the custom tab.
        </p>
        <div className="mt-4">
          <ReasoningDemoNotes />
        </div>
      </Panel>

      <Callout tone="info" title="Doc notes">
        <ul className="space-y-1.5">
          <li>
            · The page embeds the same two demos and the same Code-tab files as Reasoning
            Messages; this route reuses those files rather than copying them twice.
          </li>
          <li>
            · Its prop list for the custom component adds <code>isLatest</code>, which the
            Reasoning Messages page does not mention; the published <code>ReasoningBlock</code>{" "}
            ignores it and derives the same thing from <code>messages</code>.
          </li>
          <li>
            · The sub-slot object form (<code>header</code>, <code>contentView</code>,{" "}
            <code>toggle</code>) is only referenced here; it runs on the Reasoning Messages demo.
          </li>
        </ul>
      </Callout>
    </>
  );
}
