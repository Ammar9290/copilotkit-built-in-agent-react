import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

const DIR = "frontend/src/app/webmcp";

export default function Page() {
  return (
    <>
      <RouteHeader path="/webmcp" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          A <code>useFrontendTool</code> registration with a{" "}
          <code>webmcp</code> option. CopilotKit copies the tool&apos;s name,
          description, schema, annotations and handler onto{" "}
          <code>document.modelContext</code>. A WebMCP-aware browser agent can
          then find the tool and call it in the page, without going through the
          runtime. The CopilotKit agent can still call the same tool.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["Show me my open orders."]}
            expect="The status line reads 'absent' in a normal browser, where registration silently does nothing, as the page describes. In Chrome 149+ with WebMCP enabled it reads 'present', and the Model Context Tool Inspector lists searchOrders with readOnlyHint. Calling the tool, from the chat or the Inspector, fails with 'searchOrders is not defined', because the page's handler calls a helper the page never defines."
            fail="The status reads 'present' but the Inspector does not list searchOrders, so the webmcp option was ignored. Or the chat agent never tries the tool, so the tool did not reach the run."
          />
        </div>
      </Panel>

      <Panel title="React frontend tool (as published)">
        <SourceCode file={`${DIR}/_doc/OrderSearch.tsx`} />
      </Panel>

      <Panel
        title="WebMCP only, with no agent (as published)"
        description="Kept in the repo verbatim but not imported. It would register a second searchOrders on the same page."
      >
        <SourceCode file={`${DIR}/_doc/webmcp.ts`} />
      </Panel>

      <Panel title="Harness page">
        <SourceCode file={`${DIR}/demo-chat/page.tsx`} />
      </Panel>

      <Callout tone="warn" title="Gap: searchOrders is never defined">
        Both samples&apos; handlers call <code>searchOrders(status)</code>, and
        nothing on the page or in its links defines it. The repo leaves it
        undefined instead of inventing one. Registration and discovery can be
        tested, but every call throws a <code>ReferenceError</code>, and{" "}
        <code>tsc</code> reports <em>Cannot find name &apos;searchOrders&apos;</em>{" "}
        in both files. The samples have not changed since the last sync.
      </Callout>

      <Callout tone="info" title="Needs a WebMCP browser">
        WebMCP is a draft spec. To test the browser-agent side you need Chrome
        149 or newer with the WebMCP origin trial or{" "}
        <code>chrome://flags/#enable-webmcp-testing</code>, plus Chrome&apos;s
        Model Context Tool Inspector extension. In any other browser the{" "}
        <code>webmcp</code> option does nothing, by design.
      </Callout>
    </>
  );
}
