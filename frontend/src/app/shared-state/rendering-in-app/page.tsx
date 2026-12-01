import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

const DIR = "frontend/src/app/shared-state/rendering-in-app";

export default function Page() {
  return (
    <>
      <RouteHeader path="/shared-state/rendering-in-app" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Agent state rendered in the main view, away from the chat. The{" "}
          <code>Canvas</code> calls <code>useAgent()</code> with no id, so it
          uses the <code>default</code> agent. When the agent is ready, it fills
          in any missing <code>title</code>/<code>items</code> keys and renders
          the list. The sidebar is a second consumer of the same agent, and the
          canvas updates whenever the agent writes state, wherever the chat
          sits.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              'Add a task called "Write the launch post".',
              "(switch to “With write-back”, toggle an item, then) Which tasks are done?",
            ]}
            expect={
              <>
                Under the &ldquo;Project launch&rdquo; heading a third bullet,
                &ldquo;Write the launch post&rdquo;, appears without a reload.
                In the write-back view, clicking a toggle strikes the item
                through (<code>data-done=&quot;true&quot;</code>), and the agent
                then names that item when asked which tasks are done.
              </>
            }
            fail="The list never changes (the agent answered in prose instead of calling a state tool), or the agent's answer ignores your toggle (the write did not reach agent state)."
          />
        </div>
      </Panel>

      <Panel title="The page's files, verbatim">
        <SourceCodeGroup
          files={[
            { file: `${DIR}/_doc/components/Canvas.tsx` },
            { file: `${DIR}/_doc/app/page.tsx` },
          ]}
          note={
            <>
              Kept in a private <code>_doc/</code> folder so Next.js does not
              route <code>app/page.tsx</code>. The folder layout keeps its{" "}
              <code>../components/Canvas</code> import unchanged.
            </>
          }
        />
      </Panel>

      <Panel
        title="Harness page"
        description="'As published' mounts app/page.tsx. 'With write-back' adds the page's toggleItem fragment (region toggle-item), wired to buttons."
      >
        <SourceCode file={`${DIR}/demo-chat/page.tsx`} />
      </Panel>

      <Callout tone="warn" title="Doc notes">
        <ul className="space-y-1.5">
          <li>
            · The <code>toggleItem</code> fragment does not type-check as
            published: <code>agent.state?.items</code> is untyped, so{" "}
            <code>it</code> is implicitly <code>any</code> (TS7006). Kept
            verbatim.
          </li>
          <li>
            · The page ships no styles for <code>.canvas</code>. The harness
            adds Tailwind variants on a wrapper so the list and the{" "}
            <code>data-done</code> strike-through are visible.
          </li>
          <li>
            · Both views mount their own <code>&lt;CopilotKit&gt;</code> on{" "}
            <code>/api/copilotkit</code>, as <code>app/page.tsx</code> does. The
            agent is the Quickstart&apos;s <code>default</code> (no{" "}
            <code>maxSteps</code>), so a turn that writes state may end without
            a text reply.
          </li>
        </ul>
      </Callout>
    </>
  );
}
