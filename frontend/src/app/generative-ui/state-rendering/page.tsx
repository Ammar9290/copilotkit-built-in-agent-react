import { RouteHeader } from "@/components/route-header";
import { Callout, KeyValue, Panel } from "@/components/ui";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/state-rendering" />

      <Panel title="What this sidebar entry resolves to">
        <KeyValue
          rows={[
            ["Request", <code key="r">https://docs.copilotkit.ai/generative-ui/state-rendering</code>],
            ["Response", "308 Permanent Redirect"],
            [
              "Lands on",
              <code key="l">https://docs.copilotkit.ai/langgraph-python/generative-ui/state-rendering</code>,
            ],
            ["Markdown", "none for the built-in agent (no generative-ui/state-rendering.md)"],
            [
              "Code on the target",
              "LangGraph Python: agent.py, src/agents/shared_state_streaming.py, plus the langgraph-python showcase demo shared-state-streaming",
            ],
          ]}
        />
      </Panel>

      <Callout tone="warn" title="Not documented for the built-in agent: no demo built">
        <p>
          The Controlled folder lists State Rendering, but the URL sends you to the LangGraph
          Python framework docs. That page&apos;s backend is a Python LangGraph graph, which
          this repo has no equivalent for. Building from it would mean borrowing another
          framework&apos;s page, which this harness doesn&apos;t do. The route stays marked{" "}
          <strong>Broken</strong> until a built-in-agent version is published.
        </p>
      </Callout>
    </>
  );
}
