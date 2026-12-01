import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DOC_PAIRS = `// v1 wrapper
<CopilotKit runtimeUrl="/api/copilotkit" agent="my_agent" useSingleEndpoint={false}>

// v2 provider
<CopilotKitProvider runtimeUrl="/api/copilotkit" agentId="my_agent">`;

const DOC_SINGLE = `import express from "express";
import { CopilotRuntime, BuiltInAgent } from "@copilotkit/runtime/v2";
import { createCopilotExpressHandler } from "@copilotkit/runtime/v2/express";

const runtime = new CopilotRuntime({
  agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
});

const app = express();
app.use(
  createCopilotExpressHandler({
    runtime,
    basePath: "/api/copilotkit",
    mode: "single-route",
  }),
);`;

const DOC_THREAD_HOOK = `createCopilotExpressHandler({
  runtime,
  basePath: "/api/copilotkit",
  hooks: {
    onBeforeHandler: async ({ request, route }) => {
      const user = await resolveUser(request);

      // Routes that name a thread on \`route\`.
      if ("threadId" in route) {
        if (!(await userOwnsThread(user.id, route.threadId))) {
          throw new Response("Forbidden", { status: 403 });
        }
        return;
      }

      // agent/run and agent/connect carry the thread in the body instead.
      if (route.method === "agent/run" || route.method === "agent/connect") {
        // Clone: the handler still needs to read the original body.
        const { threadId } = await request.clone().json();
        if (threadId && !(await userOwnsThread(user.id, threadId))) {
          throw new Response("Forbidden", { status: 403 });
        }
      }
    },
  },
});`;

const DOC_INTELLIGENCE = `import { CopilotKitIntelligence } from "@copilotkit/runtime/v2";

const intelligence = new CopilotKitIntelligence({
  apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
});

const runtime = new CopilotRuntime({
  agents,
  intelligence,
  identifyUser: async (request) => {
    const user = await authenticateApplicationUser(request);
    if (!user) throw new Error("Unauthorized");
    return { id: user.id, name: user.name };
  },
});`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/backend/runtime-endpoints" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The runtime is a handful of HTTP routes under one <code>basePath</code>,
          and the browser provider has to speak the same transport as the
          handler. The demo flips <code>useSingleEndpoint</code> on one chat
          against this repo&apos;s multi-route runtime, and a probe panel sends
          each documented route the request the page describes and compares
          the status code with what the page says it should be.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "(each transport button) Hello",
              "(probe panel) Run all",
            ]}
            expect={
              <>
                &ldquo;omitted&rdquo; and <code>false</code> chat normally;{" "}
                <code>true</code> shows a <code>[data-testid=&quot;transport-error&quot;]</code>{" "}
                banner (discovery fails) and nothing streams. In the probe
                panel every row with an <code>expect</code> shows a green badge
                matching it: info 200, inspector-metadata 204, threads 403,
                clear 403, unknown agent 404, fresh-thread connect 200, both
                malformed stop bodies 400, single-route envelope 200.
              </>
            }
            fail="A red badge: the shipped runtime answers differently from the page. Note which row — that is doc drift."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCode file="frontend/src/app/backend/runtime-endpoints/demo-chat/page.tsx" />
      </Panel>

      <Panel title="Runtimes the probes hit" description="The shared multi-route runtime, and the single-route Next.js handler from Deploy to any runtime.">
        <div className="space-y-4">
          <SourceCode file="frontend/src/app/api/copilotkit/[[...slug]]/route.ts" />
          <SourceCode file="frontend/src/app/api/copilotkit-adapter-single/[[...slug]]/route.ts" />
        </div>
      </Panel>

      <Panel title="Samples shown for reference">
        <div className="space-y-4">
          <CodeBlock code={DOC_PAIRS} filename="Provider and handler pairs — as published" language="tsx" />
          <CodeBlock code={DOC_SINGLE} filename="server.ts (Express) — as published" language="ts" />
          <CodeBlock code={DOC_THREAD_HOOK} filename="Authenticating requests › onBeforeHandler — as published" language="ts" />
          <CodeBlock code={DOC_INTELLIGENCE} filename="Enable AG-UI Streams routes — as published" language="ts" />
        </div>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          The Express sample needs <code>express</code>, which this Next app
          does not install; the Next.js equivalent runs on Deploy to any
          runtime. The thread-ownership hook is exercised conceptually on
          Authentication. The Intelligence steps need a CopilotKit
          Intelligence project — requires premium, not testable locally.
        </p>
      </Panel>

      <Callout tone="info" title="What the probes cannot reach">
        Rename, delete, archive and subscribe (<code>PATCH</code>/
        <code>DELETE /threads/:id</code>, <code>/archive</code>,{" "}
        <code>/subscribe</code>) are Intelligence-only, and the JSON run/connect
        bodies with a websocket <code>joinToken</code> only appear on an
        Intelligence runtime. This harness runs in SSE mode by default.
      </Callout>

      <Callout tone="warn" title="Doc inconsistencies noticed">
        <ul className="space-y-1">
          <li>
            · The multi-route table lists five routes for Deploy to any runtime
            but this page adds <code>/inspector-metadata</code> and the thread
            routes; the two pages&apos; route lists differ.
          </li>
          <li>
            · Several curl samples use <code>localhost:4000</code>, the
            standalone-server port; inside Next.js the runtime is on the app
            port (3000 here).
          </li>
        </ul>
      </Callout>
    </>
  );
}
