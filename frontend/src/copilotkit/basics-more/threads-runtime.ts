import "server-only";

import {
  BuiltInAgent,
  CopilotKitIntelligence,
  CopilotRuntime,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";

/**
 * The runtime behind the two Threads routes (Threads Drawer, Headless
 * Threads), served at /api/copilotkit-threads.
 *
 * With CPK_INTELLIGENCE_API_KEY set it is the Headless Threads page's
 * `server.ts` (`intelligence` + `identifyUser`). Without a key it falls back
 * to SSE mode with an in-memory runner so chat still works; in that mode the
 * thread list is local to this dev server and the Drawer shows its locked view
 * (SSE runtimes report no licenseStatus).
 *
 * `CopilotRuntimeOptions` is a union — only the SSE branch takes `runner`,
 * only the Intelligence branch takes `intelligence`/`lockTtlSeconds` — so the
 * two shapes are built separately.
 */

// The Quickstart's agent, registered as `default` exactly as the page's
// `agents: { default: agent }` does.
const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
});

/**
 * Harness stand-in for the page's `verifyAppSession(request)`, which the page
 * calls but never defines. There is no sign-in here, so the identity is the
 * `x-user-id` header if a client sends one, else a fixed demo user.
 */
const DEMO_USER_ID = process.env.NEXT_PUBLIC_DEMO_USER_ID ?? "harness-local";
const DEMO_USER_NAME = process.env.NEXT_PUBLIC_DEMO_USER_NAME ?? "Harness User";

async function verifyAppSession(request: Request) {
  return {
    user: {
      id: request.headers.get("x-user-id") ?? DEMO_USER_ID,
      name: request.headers.get("x-user-name") ?? DEMO_USER_NAME,
    },
  };
}

/** Self-hosted / offline drawer licensing (Threads Drawer › Intelligence access). */
const LICENSE_TOKEN = process.env.COPILOTKIT_LICENSE_TOKEN;

export const intelligenceEnabled = Boolean(process.env.CPK_INTELLIGENCE_API_KEY);

function buildRuntime(): CopilotRuntime {
  if (!intelligenceEnabled) {
    // SSE fallback. `identifyUser` is required here too: since 1.8x an SSE
    // runtime without it refuses thread listing with 403 (`threads.access`
    // defaults to "owner").
    return new CopilotRuntime({
      agents: { default: agent },
      runner: new InMemoryAgentRunner(),
      ...(LICENSE_TOKEN ? { licenseToken: LICENSE_TOKEN } : {}),
      identifyUser: async (request) => {
        const session = await verifyAppSession(request);
        return { id: session.user.id, name: session.user.name };
      },
    });
  }

  //#region intelligence-runtime
  const runtime = new CopilotRuntime({
    agents: {
      default: agent,
    },
    // Without `intelligence` the runtime runs in SSE mode and the thread
    // UI has nothing to list — chat still works, so this fails quietly.
    intelligence: new CopilotKitIntelligence({
      apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
    }),
    // Required alongside `intelligence`: threads are scoped per user, and
    // the runtime throws at startup without it. Resolve the real
    // signed-in user — see Thread & History Lifecycle.
    identifyUser: async (request) => {
      const session = await verifyAppSession(request);
      if (!session?.user) throw new Error("Unauthorized");
      return { id: session.user.id, name: session.user.name };
    },
    // Each new thread is named from its first user message.
    // For a short title from a model, pass { model: "openai/gpt-5-mini" }.
    // Set to false to disable:
    // generateThreadNames: false,

    // Optional: tune thread lock behavior
    // lockTtlSeconds: 20,              // Lock TTL (default 20s, max 3600s)
    // lockHeartbeatIntervalSeconds: 15, // Heartbeat interval (default 15s, max 3000s)
    // lockKeyPrefix: "my-app",          // Custom Redis key prefix for the lock
    // Harness addition (Threads Drawer › Intelligence access): optional token.
    ...(LICENSE_TOKEN ? { licenseToken: LICENSE_TOKEN } : {}),
  });
  //#endregion

  return runtime;
}

export const threadsRuntime = buildRuntime();
