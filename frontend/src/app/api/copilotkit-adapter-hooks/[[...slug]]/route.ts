// Deploy to any runtime › Lifecycle Hooks — the page's `hooks` sample,
// verbatim, mounted as a Next.js multi-route handler. The page shows the
// handler alone; the runtime above it and the verb exports are the page's
// Next.js multi-route sample.
import { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    default: new BuiltInAgent({ model: "openai/gpt-6-luna" }),
  },
});

//#region hooks
const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-adapter-hooks",
  hooks: {
    // Before routing — auth, correlation IDs
    onRequest: async ({ request, path, runtime }) => {
      const token = request.headers.get("authorization");
      if (!token) {
        throw new Response("Unauthorized", { status: 401 });
      }
    },

    // After routing — route-specific authorization
    onBeforeHandler: async ({ request, route }) => {
      if ("agentId" in route) {
        console.log(`Handling ${route.method} for agent ${route.agentId}`);
      }
    },

    // After handler — modify response headers
    onResponse: async ({ response, request }) => {
      const headers = new Headers(response.headers);
      headers.set("x-request-id", crypto.randomUUID());
      return new Response(response.body, {
        status: response.status,
        headers,
      });
    },

    // On error — custom error responses
    onError: async ({ error, request }) => {
      console.error("Handler error:", error);
    },
  },
});
//#endregion

export { handler as GET, handler as POST, handler as PATCH, handler as DELETE };
