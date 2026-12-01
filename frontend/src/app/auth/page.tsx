import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DOC_FRONTEND = `import { CopilotKit } from "@copilotkit/react-core/v2";

<CopilotKit
  runtimeUrl="/api/copilotkit"
  headers={{
    Authorization: \`Bearer \${userToken}\`,
  }}
>
  <YourApp />
</CopilotKit>`;

const DOC_BACKEND = `import type { NextRequest } from "next/server";
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({ agents: { default: myAgent } });

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
  hooks: {
    onRequest: ({ request }) => {
      const authHeader = request.headers.get("authorization");
      if (!authHeader?.startsWith("Bearer ")) {
        throw new Response(
          JSON.stringify({ error: "unauthorized" }),
          { status: 401, headers: { "content-type": "application/json" } },
        );
      }
      const token = authHeader.slice("Bearer ".length);
      const user = verifyJwt(token); // your validation
      // attach user to request-scoped context here
    },
  },
});

export const POST = (req: NextRequest) => handler(req);
export const GET = (req: NextRequest) => handler(req);
export const PATCH = (req: NextRequest) => handler(req);
export const DELETE = (req: NextRequest) => handler(req);`;

const DOC_IDENTIFY = `const runtime = new CopilotRuntime({
  agents: { default: agent },
  intelligence,
  identifyUser: async (request) => {
    const session = await verifyAppSession(request); // Your server-side auth.
    if (!session?.user) throw new Error("Unauthorized"); // Backstop; see below.

    return { id: session.user.id, name: session.user.name };
  },
});`;

const DOC_OWNERSHIP = `const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
  hooks: {
    onRequest: async ({ request }) => {
      // Authenticate first: reject anonymous callers outright.
      const user = await verifyRequest(request);
      if (!user) throw new Response("Unauthorized", { status: 401 });
    },

    onBeforeHandler: async ({ request, route }) => {
      const user = await verifyRequest(request);

      // Routes that name a thread directly.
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

const DOC_SQL = `create table thread_owners (
  thread_id text primary key,
  user_id   text not null
);
create index on thread_owners (user_id);`;

const D = "frontend/src/app/auth/demo-chat";

export default function Page() {
  return (
    <>
      <RouteHeader path="/auth" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Authentication is two cooperating halves: the provider&apos;s{" "}
          <code>headers</code> prop attaches a bearer token to every runtime
          request, and the runtime&apos;s <code>onRequest</code> hook rejects a
          request before any agent code runs by throwing a{" "}
          <code>Response</code>. The demo is the page&apos;s embedded showcase
          cell: a sign-in card, a chat that works with the demo token, and the
          same chat after sign-out, where the runtime&apos;s 401 surfaces
          through <code>onError</code>.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "(click 'Sign in with demo token') Hello",
              "(click 'Sign out') Hello again",
            ]}
            expect={
              <>
                Before sign-in: <code>[data-testid=&quot;auth-sign-in-card&quot;]</code>.
                Signed in: <code>[data-testid=&quot;auth-status&quot;]</code> reads
                &ldquo;✓ Signed in as demo user&rdquo; and the reply streams.
                After sign-out the banner turns amber and sending shows{" "}
                <code>[data-testid=&quot;auth-demo-error&quot;]</code> &ldquo;Runtime
                rejected the request&rdquo; with an error code.
              </>
            }
            fail="The signed-out send still gets a reply (the hook is not attached or the header is still sent), or the signed-in chat errors (OPENAI_API_KEY)."
          />
        </div>
      </Panel>

      <Panel title="The demo (showcase source)">
        <SourceCodeGroup
          files={[
            { file: `${D}/auth-demo.tsx` },
            { file: `${D}/use-demo-auth.ts` },
            { file: `${D}/demo-token.ts` },
            { file: `${D}/auth-banner.tsx` },
            { file: `${D}/sign-in-card.tsx` },
          ]}
        />
      </Panel>

      <Panel title="The gated runtime">
        <SourceCode file="frontend/src/app/api/copilotkit-auth/[[...slug]]/route.ts" />
      </Panel>

      <Callout tone="warn" title="Departures from the showcase source">
        <ul className="space-y-1">
          <li>
            · Showcase-only plumbing dropped: <code>withForwardedHeaders</code>{" "}
            (aimock header forwarding) in the route. The showcase&apos;s TanStack{" "}
            <code>createBuiltInAgent()</code> factory is replaced by the
            Quickstart&apos;s <code>BuiltInAgent(&#123; model: &quot;openai:gpt-6-luna&quot; &#125;)</code>.
          </li>
          <li>
            · <code>@/components/ui/button</code> and{" "}
            <code>@/components/ui/card</code> (shadcn, unpublished) are
            stand-ins under <code>demo-chat/_ui/</code>; the route imports{" "}
            <code>demo-token</code> from <code>@/app/auth/demo-chat/</code>{" "}
            instead of <code>@/app/demos/auth/</code>.
          </li>
          <li>
            · The showcase page uses <code>h-screen</code>; inside this
            harness&apos;s demo frame the wrapper scrolls instead.
          </li>
        </ul>
      </Callout>

      <Panel title="The page's own samples, as published">
        <div className="space-y-4">
          <CodeBlock code={DOC_FRONTEND} filename="frontend/src/app/page.tsx" language="tsx" />
          <CodeBlock code={DOC_BACKEND} filename="app/api/copilotkit/[[...slug]]/route.ts" language="ts" />
        </div>
      </Panel>

      <Callout tone="warn" title="Doc vs. demo discrepancies">
        <ul className="space-y-1">
          <li>
            · The page&apos;s backend sample calls <code>verifyJwt</code>,
            which it never defines, and leaves <code>user</code> unused. The
            showcase demo instead compares against a fixed demo header.
          </li>
          <li>
            · The page exports <code>POST/GET/PATCH/DELETE</code>; the showcase
            route exports <code>POST/GET/PUT/DELETE/OPTIONS</code> — no{" "}
            <code>PATCH</code>, which the runtime uses for thread rename.
          </li>
          <li>
            · The showcase demo pins <code>useSingleEndpoint=&#123;false&#125;</code>{" "}
            and names the agent with <code>agent=&quot;auth-demo&quot;</code>;
            the Runtime endpoints page says omitting the flag is enough since
            1.69.0.
          </li>
          <li>
            · The showcase page does not typecheck against 1.89.0 (kept
            verbatim): <code>&lt;CopilotKit onError&gt;</code> is typed with the
            v1 <code>CopilotErrorEvent</code> (no <code>code</code>), so the
            shared <code>handleAuthError</code> is rejected there and, with a
            different signature, on <code>&lt;CopilotChat onError&gt;</code>;
            and the <code>useMemo&lt;Record&lt;string, string&gt;&gt;</code> for{" "}
            <code>headers</code> fails on its <code>{"{}"}</code> branch. Its{" "}
            <code>useEffect</code> → <code>setState</code> calls also trip the
            React Compiler lint rule.
          </li>
          <li>
            · The rejection message says &ldquo;Click Authenticate above&rdquo;;
            the demo&apos;s button is labelled &ldquo;Sign in&rdquo;.
          </li>
        </ul>
      </Callout>

      <Panel title="Thread authorization — reference" description="Documented on the page; not implemented here (no multi-user store in this harness). Intelligence-backed identifyUser requires premium — not testable locally.">
        <div className="space-y-4">
          <CodeBlock code={DOC_IDENTIFY} filename="identifyUser (Intelligence) — as published" language="ts" />
          <CodeBlock code={DOC_SQL} filename="Own the mapping — as published" language="sql" />
          <CodeBlock code={DOC_OWNERSHIP} filename="Enforce it in onBeforeHandler — as published" language="ts" />
        </div>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          The 403 that the in-memory runner returns for{" "}
          <code>GET /threads</code> without <code>identifyUser</code> is probed
          live on Runtime HTTP endpoints and AgentRunner.
        </p>
      </Panel>
    </>
  );
}
