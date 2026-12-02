import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, KeyValue, Panel, TryIt } from "@/components/ui";

import { DroppedPlumbing, TanStackBreak } from "../_genui-main/notes";

const DOC_INTELLIGENCE = `import {
  BuiltInAgent,
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  model: "openai/gpt-6-luna",
  prompt: "You are a helpful assistant.",
});

const runtime = new CopilotRuntime({
  agents: { default: agent },
  // Intelligence stores threads and runs. Do not pass \`runner\` as well.
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  // Replace this fixed user with the user from your verified session.
  identifyUser: () => ({ id: "demo-user", name: "Demo User" }),
  // Unchanged from the in-memory setup.
  mcpApps: {
    servers: [
      {
        type: "http",
        url: "https://mcp.excalidraw.com/mcp",
        serverId: "excalidraw",
      },
    ],
  },
});`;

// ADDED: third snippet (display modes, hostContext) added to the doc 2026-12-02.
const DOC_PROVIDER_OPTS = `<CopilotKit runtimeUrl="/api/copilotkit" mcpApps={{ allowSameOriginFallback: true }}>
  {children}
</CopilotKit>

<CopilotKit runtimeUrl="/api/copilotkit" mcpApps={{ modelContext: true }}>
  {children}
</CopilotKit>

<CopilotKit
  runtimeUrl="/api/copilotkit"
  mcpApps={{ hostContext: { availableDisplayModes: ["inline"] } }}
>
  {children}
</CopilotKit>`;

const D = "frontend/src/app/generative-ui/mcp-apps/_demo/mcp-apps";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/mcp-apps" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The runtime&apos;s <code>mcpApps.servers</code> lists one remote MCP Apps server,
          the hosted Excalidraw server. The MCP Apps middleware gives that server&apos;s
          tools to the agent on each run. When a tool with a UI resource is called, the
          middleware fetches the resource. The built-in <code>MCPAppsActivityRenderer</code>{" "}
          then mounts it as a sandboxed iframe. The frontend is a plain{" "}
          <code>&lt;CopilotChat /&gt;</code> with no renderer wiring.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Use Excalidraw to draw a simple flowchart with three steps.",
              "Sketch a system diagram",
            ]}
            expect="A tool call to create_view, then an interactive Excalidraw iframe in the chat with 3–5 shapes joined by arrows, plus one short sentence from the agent."
            fail="Plain text describing a diagram means the server's tools never reached the model (server unreachable, or factory not forwarding input.tools). An empty or blocked iframe means the widget failed in the opaque-origin sandbox. An error banner on send is the @tanstack/ai version break."
          />
        </div>
      </Panel>

      <Panel title="External service">
        <KeyValue
          rows={[
            ["MCP server", <code key="u">https://mcp.excalidraw.com</code>],
            ["Transport", "http, serverId \"excalidraw\""],
            ["Override", <code key="e">MCP_SERVER_URL</code>],
            ["Local server", "none needed (the old npm run mcp:apps reference server on :3108 is not used by the current doc)"],
          ]}
        />
      </Panel>

      <TanStackBreak />

      <Panel title="Frontend (from the page's Code tab)">
        <SourceCodeGroup
          files={[
            { file: `${D}/page.tsx` },
            { file: `${D}/chat.tsx` },
            { file: `${D}/suggestions.ts` },
          ]}
        />
      </Panel>

      <Panel title="Runtime and agent (from the Code tab)">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/api/copilotkit-mcp-apps/route.ts" },
            { file: "frontend/src/copilotkit/genui-main/factory/mcp-apps-factory.ts" },
          ]}
        />
      </Panel>

      <Panel title="Intelligence variant and provider options (as published, shown)" description="Need a CPK_INTELLIGENCE_API_KEY, or are opt-in security trade-offs, so they aren't mounted.">
        <div className="space-y-4">
          <CodeBlock code={DOC_INTELLIGENCE} language="ts" filename="app/api/copilotkit/[[...slug]]/route.ts — Intelligence (excerpt)" />
          <CodeBlock code={DOC_PROVIDER_OPTS} language="tsx" filename="provider options" />
        </div>
      </Panel>

      <DroppedPlumbing />

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · Server URL drift: the demo runtime uses <code>https://mcp.excalidraw.com</code>,
            while the Intelligence snippet on the same page uses{" "}
            <code>https://mcp.excalidraw.com/mcp</code>. Both use <code>serverId: &quot;excalidraw&quot;</code>.
          </li>
          <li>
            · The Code-tab runtime also registers <code>headless-complete</code> (a
            Basics-section demo) on this route. Kept as published. It is unused here.
          </li>
          <li>
            · The factory comment says the app pins runtime 1.60.2 and the showcase
            package.json says 1.68.2. This repo has 1.89.0.
          </li>
          <li>
            · The Intelligence snippet uses the model id <code>openai/gpt-6-luna</code> (slash
            form); the factories use <code>gpt-6-luna</code>.
          </li>
        </ul>
      </Callout>

      <Panel title="Harness wrapper">
        <SourceCode file="frontend/src/app/generative-ui/mcp-apps/demo-chat/page.tsx" />
      </Panel>
    </>
  );
}
