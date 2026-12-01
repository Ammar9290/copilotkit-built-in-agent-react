import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DOC_RUNTIME_HALF = `const runtime = new CopilotRuntime({
  agents: { default: agent },
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});
export default handler;`;

const DOC_TANSTACK_REASONING = `import { BuiltInAgent, convertInputToTanStackAI } from "@copilotkit/runtime/v2";
import { chat } from "@tanstack/ai";
import { anthropicText } from "@tanstack/ai-anthropic";

const agent = new BuiltInAgent({
  type: "tanstack",
  factory: ({ input, abortController }) => {
    const { messages, systemPrompts } = convertInputToTanStackAI(input);
    return chat({
      adapter: anthropicText("claude-sonnet-4-6"),
      messages,
      systemPrompts,
      modelOptions: {
        thinking: { type: "adaptive", display: "summarized" },
      },
      abortController,
    });
  },
});`;

const DOC_TANSTACK_PROPS = `import { BuiltInAgent, convertInputToTanStackAI } from "@copilotkit/runtime/v2";
import { chat } from "@tanstack/ai";
import { openaiText } from "@tanstack/ai-openai";
import { anthropicText } from "@tanstack/ai-anthropic";

const agent = new BuiltInAgent({
  type: "tanstack",
  factory: ({ input, abortController }) => {
    const props = (input.forwardedProps ?? {}) as Record<string, unknown>;
    const { messages, systemPrompts } = convertInputToTanStackAI(input);

    const adapter =
      props.model === "anthropic/claude-sonnet-4-6"
        ? anthropicText("claude-sonnet-4-6")
        : openaiText("gpt-6-luna");

    const modelOptions: Record<string, unknown> = {};
    if (
      typeof props.temperature === "number" &&
      props.temperature >= 0 && props.temperature <= 1
    )
      modelOptions.temperature = props.temperature;

    return chat({
      adapter,
      messages,
      systemPrompts,
      modelOptions,
      abortController,
    });
  },
});`;

const DOC_PROPS_PROVIDER = `<CopilotKit
  properties={{ model: "openai/gpt-6-luna", temperature: 0.3 }}
>
  <CopilotChat />
</CopilotKit>`;

const F = "frontend/src/copilotkit/backend/factory";

export default function Page() {
  return (
    <>
      <RouteHeader path="/backend/custom-agent" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Factory mode keeps <code>BuiltInAgent</code>&apos;s run lifecycle but
          hands the model call to your own function: an AI SDK{" "}
          <code>streamText</code>, a TanStack <code>chat()</code>, or an async
          generator yielding AG-UI events. Every sample on the page is
          registered here as its own agent id on the shared runtime, and the
          demo switches between them with the raw event stream alongside.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "(With Tools · Custom) anything — e.g. weather?",
              "(Quick Start · AI SDK) Tell me a one-line joke",
              "(With Tools · AI SDK) What time is it for me?",
              "(Context & State · AI SDK) What's my favorite color?",
            ]}
            expect={
              <>
                Custom-tools needs no key: the log shows{" "}
                <code>TOOL_CALL_START/ARGS/END/RESULT</code> for{" "}
                <code>getWeather</code> then the reply &ldquo;The weather in San
                Francisco is 72°F.&rdquo; AI SDK streams a joke. With Tools
                calls <code>get_local_time</code> (a <code>TOOL_CALL_*</code>{" "}
                run, then the time). Context answers &ldquo;teal&rdquo;.
                Quick Start · Custom ends in <code>RUN_ERROR</code> by design
                (placeholder URL).
              </>
            }
            fail="Every OpenAI-backed agent errors: check OPENAI_API_KEY and whether the gpt-6-luna model id is accepted by your account. Reasoning errors without ANTHROPIC_API_KEY."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCode file="frontend/src/app/backend/custom-agent/demo-chat/page.tsx" />
      </Panel>

      <Panel title="Where the agents are registered">
        <SourceCode file="frontend/src/copilotkit/groups/backend.ts" />
      </Panel>

      <Panel
        title="The factories, one file per sample"
        description="Each is the page's agent code verbatim; the only edit is `export` on `agent`."
      >
        <SourceCodeGroup
          files={[
            { file: `${F}/aisdk.ts` },
            { file: `${F}/tanstack.ts` },
            { file: `${F}/custom.ts` },
            { file: `${F}/aisdk-tools.ts` },
            { file: `${F}/tanstack-tools.ts` },
            { file: `${F}/custom-tools.ts` },
            { file: `${F}/aisdk-reasoning.ts` },
            { file: `${F}/aisdk-context.ts` },
            { file: `${F}/tanstack-context.ts` },
            { file: `${F}/aisdk-props.ts` },
          ]}
        />
      </Panel>

      <Panel
        title="The Quick Start's runtime half, as published"
        description="Each Quick Start tab ends with this. It exports a bare Fetch handler from src/copilotkit.ts — not a Next.js route — so here the agents go on the shared runtime instead."
      >
        <CodeBlock code={DOC_RUNTIME_HALF} filename="src/copilotkit.ts (tail) — as published" language="ts" />
        <div className="mt-4">
          <CodeBlock code={DOC_PROPS_PROVIDER} filename="app/page.tsx — as published (used verbatim by the demo)" language="tsx" />
        </div>
      </Panel>

      <Panel
        title="Not runnable here: needs @tanstack/ai-anthropic"
        description="Shown, not registered — importing an uninstalled package would break the shared runtime for every route."
      >
        <div className="space-y-4">
          <CodeBlock code={DOC_TANSTACK_REASONING} filename="With Reasoning › TanStack AI — as published" language="ts" />
          <CodeBlock code={DOC_TANSTACK_PROPS} filename="With forwardedProps › TanStack AI — as published" language="ts" />
        </div>
      </Panel>

      <Callout tone="warn" title="Doc code that does not typecheck against the installed packages (kept verbatim)">
        <ul className="space-y-1">
          <li>
            · Every TanStack sample: <code>chat(&#123; adapter, messages, systemPrompts, abortController &#125;)</code>{" "}
            fails <code>tsc</code> against <code>@tanstack/ai@1.0.1</code> —{" "}
            <em>Property &apos;threadId&apos; is missing</em>. The installed
            TanStack AI requires a <code>threadId</code> the page never passes.
            Runtime behaviour is unverified until browser-tested.
          </li>
          <li>
            · Quick Start · Custom posts to{" "}
            <code>https://your-llm-api.com/chat</code>, a placeholder. It is
            kept, so that agent always ends in <code>RUN_ERROR</code>.
          </li>
          <li>
            · The <code>forwardedProps</code> AI SDK sample picks{" "}
            <code>openai(&quot;gpt-6-luna&quot;)</code> on both branches of its
            ternary, so the model preference has no effect; only the bounded
            temperature does.
          </li>
          <li>
            · The sidebar calls this page &ldquo;Use any model router&rdquo;;
            the page itself is titled &ldquo;Use your own LLM backend (factory
            mode)&rdquo;.
          </li>
        </ul>
      </Callout>
    </>
  );
}
