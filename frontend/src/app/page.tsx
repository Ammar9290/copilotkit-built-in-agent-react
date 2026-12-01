import Link from "next/link";

import { IntelligenceStatus } from "@/components/intelligence-status";
import { RouteHeader } from "@/components/route-header";
import { Callout, KeyValue, Panel, TryIt } from "@/components/ui";
import { DOCS_ROOT } from "@/lib/nav-config";
import { DocDriftPanel } from "@/components/doc-drift-panel";

/** Dynamic: the doc-sync readouts below read the snapshot off disk. */
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <>
      <RouteHeader path="/" />


      <DocDriftPanel />

      <Panel title="What this is">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          A working test harness for CopilotKit&apos;s <strong>built-in
          agent</strong> — the agent that ships inside{" "}
          <code>@copilotkit/runtime/v2</code>, with no third-party agent
          framework anywhere in the stack. Each route implements one doc page
          against a real agent and shows the exact source that makes it work.
        </p>
        <div className="mt-4">
          <KeyValue
            rows={[
              [
                "Docs tracked",
                <a
                  key="d"
                  href={DOCS_ROOT}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--accent)] underline underline-offset-4"
                >
                  {DOCS_ROOT}
                </a>,
              ],
            ]}
          />
        </div>
      </Panel>

      <Panel
        title="Connection"
        description="Probed on the server during render, from /api/copilotkit/info — not from whether the env vars happen to be set."
      >
        <IntelligenceStatus />
      </Panel>

      <Panel title="Agents">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          The shared runtime at <code>/api/copilotkit</code> serves the
          Quickstart&apos;s <code>default</code> agent plus the agent ids other
          pages register (<code>src/copilotkit/groups/</code>). Pages whose doc
          code publishes its own runtime have one under{" "}
          <code>app/api/copilotkit-&lt;demo&gt;/</code>.{" "}
          <code>/api/copilotkit/info</code> lists every shared agent.
        </p>
      </Panel>

      <Panel title="Start here">
        <TryIt
          prompts={["What can you do?"]}
          expect={
            <>
              On{" "}
              <Link href="/quickstart" className="underline">
                /quickstart
              </Link>
              , a streamed reply rendered as markdown.
            </>
          }
          fail="An error banner — check that OPENAI_API_KEY is set and restart the dev server."
        />
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          The{" "}
          <Link
            href="/status"
            className="text-[var(--accent)] underline underline-offset-4"
          >
            status overview
          </Link>{" "}
          lists every route in one table.
        </p>
      </Panel>
    </>
  );
}
