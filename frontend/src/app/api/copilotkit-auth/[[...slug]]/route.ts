// Dedicated runtime for the /auth demo — the showcase's
// `api/copilotkit-auth/[[...slug]]/route.ts` (the source the Authentication
// page's interactive demo embeds), with its showcase-only plumbing dropped:
//
// - `withForwardedHeaders` (aimock fixture routing) is gone; the handlers call
//   `handler(req)` directly.
// - `createBuiltInAgent()` from the showcase's TanStack factory is replaced by
//   the Quickstart's `BuiltInAgent` — the factory is showcase infrastructure,
//   not something the page publishes.
//
// Demonstrates framework-native request authentication via the V2 runtime's
// `onRequest` hook, which runs before routing and short-circuits with a 401
// Response when the Authorization header is missing or invalid.

import type { NextRequest } from "next/server";
import {
  BuiltInAgent,
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { DEMO_AUTH_HEADER } from "@/app/auth/demo-chat/demo-token";

const runtime = new CopilotRuntime({
  agents: { "auth-demo": new BuiltInAgent({ model: "openai:gpt-6-luna" }) },
  runner: new InMemoryAgentRunner(),
});

const BASE_PATH = "/api/copilotkit-auth";

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: BASE_PATH,
  hooks: {
    onRequest: ({ request }) => {
      const authHeader = request.headers.get("authorization");
      if (authHeader !== DEMO_AUTH_HEADER) {
        // Throwing a Response short-circuits the pipeline — the runtime maps
        // the thrown Response to the HTTP response verbatim.
        throw new Response(
          JSON.stringify({
            error: "unauthorized",
            message:
              "Missing or invalid Authorization header. Click Authenticate above to send messages.",
          }),
          {
            status: 401,
            headers: { "content-type": "application/json" },
          },
        );
      }
    },
  },
});

export const POST = (req: NextRequest) => handler(req);
export const GET = (req: NextRequest) => handler(req);
export const PUT = (req: NextRequest) => handler(req);
export const DELETE = (req: NextRequest) => handler(req);
export const OPTIONS = (req: NextRequest) => handler(req);
