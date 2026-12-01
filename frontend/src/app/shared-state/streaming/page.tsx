import { RouteHeader } from "@/components/route-header";
import { Callout, Panel } from "@/components/ui";

export default function Page() {
  return (
    <>
      <RouteHeader path="/shared-state/streaming" />

      <Callout tone="warn" title="No built-in-agent version of this page">
        <p>
          The sidebar entry <code>/shared-state/streaming</code> returns a 308
          redirect to <code>/langgraph-python/shared-state/streaming</code>, and{" "}
          <code>/shared-state/streaming.md</code> returns a 404. The streaming
          section of the Shared State page says the feature is not yet available
          for CopilotKit&apos;s Built-in Agent, and it shows no code.
        </p>
        <p className="mt-2">
          Nothing here is built from the LangGraph page. Its backend
          (state-streaming middleware on a graph) does not apply to this agent.
        </p>
      </Callout>

      <Panel title="What exists upstream">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The built-in-agent showcase has a <code>shared-state-streaming</code>{" "}
          demo. Its manifest still lists <code>shared-state-streaming</code>{" "}
          under <code>not_supported_features</code>, and the demo only runs
          there against recorded test fixtures. Check again when the docs
          publish a built-in-agent version of this page.
        </p>
      </Panel>
    </>
  );
}
