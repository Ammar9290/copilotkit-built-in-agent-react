import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DOC_LIMITS = `runner: new InMemoryAgentRunner({
  maxThreads: 200,
  maxRunsPerThread: 50,
  maxBytes: 128 * 1024 ** 2, // 128 MiB
}),`;

const DOC_SUPERSEDE = `import { InMemoryAgentRunner } from "@copilotkit/runtime/v2";

const runner = new InMemoryAgentRunner({ onConcurrentRun: "supersede" });`;

const DOC_SQLITE = `// npm install @copilotkit/sqlite-runner better-sqlite3
import { CopilotRuntime, BuiltInAgent } from "@copilotkit/runtime/v2";
import { SqliteAgentRunner } from "@copilotkit/sqlite-runner";

const runtime = new CopilotRuntime({
  agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
  runner: new SqliteAgentRunner({ dbPath: "./data/threads.db" }),
});`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/backend/agent-runner" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The runner decides where thread history lives and serves the
          runtime&apos;s run, connect and stop calls. The demo&apos;s runtime
          uses the page&apos;s <code>MyRunner</code> subclass of{" "}
          <code>InMemoryAgentRunner</code>, and a log reads back every{" "}
          <code>run()</code> and <code>connect()</code> it handled. Pinning the
          thread id makes the reconnect path observable: reload and the
          in-memory history is replayed.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Remember the word 'pineapple'.",
              "(reload the page) What word did I ask you to remember?",
              "(probe panel) Run all",
            ]}
            expect={
              <>
                The first page load logs a <code>connect()</code> for the
                thread before any <code>run()</code> (no 404 — the in-memory
                runner returns an empty stream). Each message logs{" "}
                <code>run()</code>. After a reload the earlier transcript is
                back and another <code>connect()</code> appears. The thread
                list probe returns 403 (no <code>identifyUser</code>); the
                thread&apos;s own messages return 200 to anyone with its id.
              </>
            }
            fail="The transcript is empty after a reload while the dev server is still up, or no calls are logged (the runtime is not using MyRunner)."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCode file="frontend/src/app/backend/agent-runner/demo-chat/page.tsx" />
      </Panel>

      <Panel title="MyRunner" description="The page's class; the record() lines are the harness's instrumentation.">
        <SourceCode file="frontend/src/copilotkit/backend/my-runner.ts" />
      </Panel>

      <Panel title="The runtime it is plugged into">
        <div className="space-y-4">
          <SourceCode file="frontend/src/app/api/copilotkit-agent-runner/[[...slug]]/route.ts" />
          <SourceCode file="frontend/src/app/api/backend-runner-log/route.ts" />
        </div>
      </Panel>

      <Panel title="Options shown for reference">
        <div className="space-y-4">
          <CodeBlock code={DOC_LIMITS} filename="Bounding in-memory history — as published" language="ts" />
          <CodeBlock code={DOC_SUPERSEDE} filename="Handling a second run on a busy thread — as published" language="ts" />
          <CodeBlock code={DOC_SQLITE} filename="SqliteAgentRunner — as published" language="ts" />
        </div>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          Limits are deliberately not set: they are process-global, so they
          would re-bound every runtime in this harness. SqliteAgentRunner needs{" "}
          <code>@copilotkit/sqlite-runner</code> and <code>better-sqlite3</code>,
          which are not installed.
        </p>
      </Panel>

      <Callout tone="warn" title="Notes">
        <ul className="space-y-1">
          <li>
            · The page&apos;s samples use the slash model form{" "}
            <code>openai/gpt-6-luna</code>, the Quickstart the colon form{" "}
            <code>openai:gpt-6-luna</code>; both parse. Kept as published.
          </li>
          <li>
            · <code>AgentCoreRunner</code> (the page&apos;s production example)
            lives on the AWS AgentCore deploy page, outside this harness.
          </li>
        </ul>
      </Callout>
    </>
  );
}
