import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DOC_ROUTE = `import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    // your agents go here
  },
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;`;

const DOC_NAMES = `// app/api/copilotkit/[[...slug]]/route.ts
const runtime = new CopilotRuntime({
  agents: {
    // \`my_agent\` is the key — the one string the frontend may ask for.
    my_agent: new HttpAgent({ url: "http://localhost:8000/" }),
  },
});

// app/providers.tsx
<CopilotKit runtimeUrl="/api/copilotkit" agent="my_agent" useSingleEndpoint={false}>
  <YourApp />
</CopilotKit>`;

const DOC_BUILTIN_MW = `const runtime = new CopilotRuntime({
  agents: { default: myAgent },
  a2ui: {}, // enables A2UI rendering for all agents
});

// scoped:
a2ui: { agents: ["my-agent"] }

const runtime = new CopilotRuntime({
  agents: { default: myAgent },
  mcpApps: {
    servers: [
      { type: "http", url: "http://localhost:3108/mcp" },
    ],
  },
});`;

const DOC_FORWARD = `const runtime = new CopilotRuntime({
  agents: { default: myAgent },
  forwardHeaders: {
    // Strip additional headers on top of the default denylist:
    deny: ["x-internal-debug"],
    denyPrefixes: ["x-acme-"],
  },
});

// Allowlist mode: forward ONLY these two, nothing else.
forwardHeaders: { allow: ["authorization", "x-tenant-id"] }`;

const DOC_DIRECT = `import { HttpAgent } from "@ag-ui/client";
import { CopilotKit } from "@copilotkit/react-core/v2";

const myAgent = new HttpAgent({
  url: "https://my-agent.example.com",
});

<CopilotKit agents__unsafe_dev_only={{ "my-agent": myAgent }}>
  <YourApp />
</CopilotKit>;`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/backend/copilot-runtime" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The runtime is the trusted server hop between the browser and the
          agents: it holds the keys, resolves an agent by its registry key, and
          streams AG-UI events back. This route runs the page&apos;s route file
          on its own path, with the page&apos;s <code>default</code> agent
          registered and its <code>forwardHeaders</code> policy applied, and a
          chat that names no agent so the <code>default</code> rule is what
          picks it.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["What can you do?", "(probe panel) Run all"]}
            expect={
              <>
                The reply streams in the chat; the right-hand log fills with{" "}
                <code>RUN_STARTED</code> → <code>TEXT_MESSAGE_*</code> →{" "}
                <code>RUN_FINISHED</code> (wait for{" "}
                <code>[data-event-type=&quot;RUN_FINISHED&quot;]</code>). The{" "}
                <code>/info</code> probe returns 200 listing <code>default</code>;
                the <code>my_agent</code> run probe returns 404 because that key
                was never registered.
              </>
            }
            fail="An error banner in the chat (OPENAI_API_KEY missing, or a model id the provider rejects), or /info 404 (basePath does not match the mount path)."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCode file="frontend/src/app/backend/copilot-runtime/demo-chat/page.tsx" />
      </Panel>

      <Panel title="This route's runtime" description="Read from disk.">
        <SourceCode file="frontend/src/app/api/copilotkit-copilot-runtime/[[...slug]]/route.ts" />
      </Panel>

      <Panel title="The page's route file, as published">
        <CodeBlock code={DOC_ROUTE} filename="app/api/copilotkit/[[...slug]]/route.ts — as published" language="ts" />
      </Panel>

      <Callout tone="info" title="Departures from the published route">
        <ul className="space-y-1">
          <li>
            · Mounted at <code>/api/copilotkit-copilot-runtime</code> (basePath
            to match) so the shared runtime stays the Quickstart&apos;s.
          </li>
          <li>
            · <code>agents</code> is filled with the page&apos;s own &ldquo;The
            default agent&rdquo; sample; the route sample leaves it empty, and an
            empty runtime has nothing to chat with.
          </li>
          <li>
            · The <code>forwardHeaders</code> sample is applied. This runtime
            only serves an in-process <code>BuiltInAgent</code>, so there is no
            outbound agent request to observe the policy on — it is configured,
            not exercised.
          </li>
        </ul>
      </Callout>

      <Panel title="Samples shown for reference" description="Not wired: they need an external agent server, or belong to another section's route.">
        <div className="space-y-4">
          <CodeBlock code={DOC_NAMES} filename="Which name identifies an agent — as published" language="tsx" />
          <CodeBlock code={DOC_BUILTIN_MW} filename="Built-in middleware (a2ui, mcpApps) — as published" language="ts" />
          <CodeBlock code={DOC_FORWARD} filename="Forwarding request headers — as published" language="ts" />
          <CodeBlock code={DOC_DIRECT} filename="Connecting to an AG-UI agent directly — as published" language="tsx" />
        </div>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          The A2UI and MCP Apps options are exercised on the Generative UI
          routes; direct connections on Self-managed agents.
        </p>
      </Panel>

      <Callout tone="warn" title="Doc inconsistencies noticed">
        <ul className="space-y-1">
          <li>
            · The v1-migration callout says to remove{" "}
            <code>useSingleEndpoint=&#123;true&#125;</code>, and the transport
            is auto-detected since 1.69.0 — yet the &ldquo;Which name&rdquo;
            sample still pins <code>useSingleEndpoint=&#123;false&#125;</code>.
            Harmless against a multi-route handler, but unnecessary.
          </li>
          <li>
            · The <code>a2ui</code>, <code>mcpApps</code> and{" "}
            <code>forwardHeaders</code> samples are titled{" "}
            <code>app/api/copilotkit/route.ts</code> (no catch-all), while the
            route file on the same page is <code>[[...slug]]/route.ts</code>.
            A multi-route handler in a non-catch-all file 404s on{" "}
            <code>/info</code>.
          </li>
          <li>
            · <code>sseKeepAliveIntervalSeconds</code> is named without saying
            where it goes. In 1.89.0 it is a <code>CopilotRuntime</code>{" "}
            constructor option.
          </li>
        </ul>
      </Callout>
    </>
  );
}
