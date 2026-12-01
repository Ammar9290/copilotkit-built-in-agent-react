import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DIR = "frontend/src/app/human-in-the-loop/_demos";

const DOC_APPROVE = `function ApprovalInterrupt() {
  useInterrupt({
    render: ({ interrupt, resolve, cancel }) => (
      <div className="p-3 border rounded">
        <p>{interrupt?.message ?? "Approve this action?"}</p>
        <div className="mt-2 flex gap-2">
          <button onClick={() => resolve({ approved: true })}>Approve</button>
          <button onClick={() => cancel()}>Cancel</button>
        </div>
      </div>
    ),
  });
  return null;
}`;

const DOC_MULTI = `useInterrupt({
  render: ({ interrupts, resolve, cancel }) => (
    <ul>
      {interrupts.map((i) => (
        <li key={i.id}>
          {i.message}
          <button onClick={() => resolve({ ok: true }, i.id)}>Approve</button>
          <button onClick={() => cancel(i.id)}>Cancel</button>
        </li>
      ))}
    </ul>
  ),
});`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/human-in-the-loop/useInterrupt" />

      <Callout tone="warn" title="Not available on this framework, per the page itself">
        The page tells built-in-agent users to use{" "}
        <code>useHumanInTheLoop</code> instead, because interrupts are
        temporarily unavailable on the Built-in Agent. The embedded{" "}
        <code>gen-ui-interrupt</code> demo is mounted verbatim so the claim can
        be checked. Its backend tool (<code>schedule_meeting</code> calling
        LangGraph&apos;s <code>interrupt()</code>) has no built-in-agent
        counterpart, so no interrupt ever arrives.
      </Callout>

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <code>useInterrupt</code> is the render contract for a pause that
          agent code enforces. The agent finishes its run with an interrupt
          (either a <code>RUN_FINISHED</code> whose outcome is{" "}
          <code>interrupt</code>, or a custom <code>on_interrupt</code> event).
          The hook renders your component, and <code>resolve</code>/
          <code>cancel</code> start the resume run. The demo renders a time
          picker inline in the chat (<code>renderInChat: true</code>) from{" "}
          <code>event.value</code>.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["Book an intro call with the sales team to discuss pricing."]}
            expect="Expected on this backend: a plain text reply and no picker. That confirms the page's 'unavailable' note. A picker would mean interrupts started working, so flip the status."
            fail="A runtime error in the chat. The demo should degrade to plain chat, not crash."
          />
        </div>
      </Panel>

      <Panel title="The demo (from the page's Code tab)">
        <SourceCodeGroup
          files={[
            { file: `${DIR}/gen-ui-interrupt/page.tsx` },
            { file: `${DIR}/gen-ui-interrupt/_components/time-picker-card.tsx` },
            { file: `${DIR}/gen-ui-interrupt/suggestions.ts` },
            { file: `${DIR}/_shared/interrupt-fallback-slots.ts` },
          ]}
        />
      </Panel>

      <Panel title="Other samples on the page (reference)">
        <div className="space-y-4">
          <CodeBlock code={DOC_APPROVE} filename="Approve / Cancel example (as published)" language="tsx" />
          <CodeBlock code={DOC_MULTI} filename="Multi-interrupt (as published)" language="tsx" />
        </div>
      </Panel>

      <Callout tone="info" title="Discrepancy: the 1.89.0 runtime does have interrupt plumbing">
        The installed <code>@copilotkit/runtime@1.89.0</code> BuiltInAgent
        accepts tool definitions with <code>interrupt: true</code>, emits{" "}
        <code>RUN_FINISHED</code> with <code>outcome.type: &quot;interrupt&quot;</code>,
        and maps <code>input.resume</code> entries back to tool results. Factory
        mode also gets <code>ctx.interrupt()</code>. No doc page publishes this
        API for the built-in agent, so it is not used here. The page&apos;s
        &ldquo;temporarily unavailable&rdquo; note may be out of date.
      </Callout>

      <Panel title="Harness wrapper">
        <SourceCode file="frontend/src/app/human-in-the-loop/useInterrupt/demo-chat/page.tsx" />
      </Panel>
    </>
  );
}
