import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DOC_RUNTIME = `import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { lastTurnOnly, TrimHistoryMiddleware } from "./trim-history";

const agent = new HttpAgent({ url: process.env.AGENT_URL! });
agent.use(new TrimHistoryMiddleware(lastTurnOnly));

const runtime = new CopilotRuntime({
  agents: { default: agent },
});`;

const DOC_SELF = `import { HttpAgent } from "@ag-ui/client";
import { CopilotKit } from "@copilotkit/react-core/v2";
import { lastTurnOnly, TrimHistoryMiddleware } from "./trim-history";

const supportAgent = new HttpAgent({ url: "https://agents.example.com/support" });
supportAgent.use(new TrimHistoryMiddleware(lastTurnOnly));

<CopilotKit selfManagedAgents={{ "support-agent": supportAgent }}>
  <YourApp />
</CopilotKit>;`;

/**
 * Runs the page's check-trim-history script in the server process. The script
 * asserts at module scope, so importing it IS running it; a failed assertion
 * rejects the import. Node caches the module, so only the first render after
 * a server start actually re-runs it.
 */
async function runCheck(): Promise<{ ok: boolean; out: string }> {
  const logs: string[] = [];
  const original = console.log;
  console.log = (...args: unknown[]) => {
    logs.push(args.map(String).join(" "));
    original(...args);
  };
  try {
    await import("@/copilotkit/backend/check-trim-history");
    return {
      ok: true,
      out: logs.join("\n") || "(already imported in this server process — it passed on first import)",
    };
  } catch (err) {
    return { ok: false, out: String(err) };
  } finally {
    console.log = original;
  }
}

export default async function Page() {
  const check = await runCheck();

  return (
    <>
      <RouteHeader path="/backend/message-history" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          By default every run carries the whole transcript. For an agent that
          keeps its own history that is a duplicate, and the page offers three
          places to cut it: a <code>messageFilter</code> on the provider, an
          AG-UI middleware on the runtime&apos;s agent, or the same middleware
          on an agent you construct and hand to the provider. The demo sends a
          conversation through each to an agent that answers with the list of
          messages it actually received.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["(each mode) first", "second", "third"]}
            expect={
              <>
                No trimming: the third reply starts <code>Received 5 message(s)</code>.
                messageFilter: always <code>Received 1 message(s)</code>, while
                the chat still shows the whole conversation. Runtime middleware
                and self-managed: <code>Received 1 message(s)</code> (just the
                last user turn), prefixed <code>[runtime middleware]</code> /{" "}
                <code>[self-managed]</code>.
              </>
            }
            fail="Counts grow in a trimmed mode (the filter or middleware is not applied), or the self-managed mode errors (selfManagedAgents may require a license key outside localhost)."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCode file="frontend/src/app/backend/message-history/demo-chat/page.tsx" />
      </Panel>

      <Panel title="trim-history.ts, verbatim">
        <SourceCode file="frontend/src/copilotkit/backend/trim-history.ts" />
      </Panel>

      <Panel
        title="check-trim-history.ts — run on this server"
        description="The page's doctest script, verbatim, imported during this render."
        actions={
          <span
            data-testid="trim-check"
            data-ok={check.ok ? "true" : "false"}
            className={`rounded px-2 py-0.5 text-xs font-semibold ${
              check.ok
                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
                : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200"
            }`}
          >
            {check.ok ? "passed" : "failed"}
          </span>
        }
      >
        <pre className="mb-4 whitespace-pre-wrap rounded bg-slate-950 p-3 font-mono text-xs text-slate-200">{check.out}</pre>
        <SourceCode file="frontend/src/copilotkit/backend/check-trim-history.ts" />
      </Panel>

      <Panel title="Where the runtime and self-managed placements are wired">
        <div className="space-y-4">
          <SourceCode file="frontend/src/copilotkit/groups/backend.ts" />
          <SourceCode file="frontend/src/copilotkit/backend/message-count-agent.ts" />
          <SourceCode file="frontend/src/app/api/ag-ui-echo-server/route.ts" />
        </div>
      </Panel>

      <Panel title="The page's placement samples, as published">
        <div className="space-y-4">
          <CodeBlock code={DOC_RUNTIME} filename="app/api/copilotkit/[[...slug]]/route.ts — as published" language="ts" />
          <CodeBlock code={DOC_SELF} filename="app/page.tsx — as published" language="tsx" />
        </div>
      </Panel>

      <Callout tone="warn" title="Departures and doc issues">
        <ul className="space-y-1">
          <li>
            · The runtime sample attaches the middleware to an{" "}
            <code>HttpAgent</code> at <code>AGENT_URL</code>; here it is
            attached to the harness&apos;s in-process message-count agent (no
            agent server needed). The self-managed sample&apos;s URL{" "}
            <code>agents.example.com</code> is replaced by the local stand-in{" "}
            <code>/api/ag-ui-echo-server</code>.
          </li>
          <li>
            · <code>check-trim-history.ts</code> line 61,{" "}
            <code>trimmedParallel[i].toolCallId</code>, does not typecheck:
            the optional-chained role test in the loop condition does not
            narrow the <code>Message</code> union, so <code>tsc</code> reports{" "}
            <em>Property &apos;toolCallId&apos; does not exist on type &apos;Message&apos;</em>.
            It still runs. Kept verbatim.
          </li>
          <li>
            · <code>selfManagedAgents</code> is documented as Enterprise-plan;
            the page notes production use needs a <code>publicLicenseKey</code>.
          </li>
        </ul>
      </Callout>
    </>
  );
}
