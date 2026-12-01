// Deploy to any runtime › Next.js App Router › Single-route, as published —
// including the page's own file title, `[[...slug]]/route.ts`, although the
// callout under the sample says single-route needs no catch-all. Only basePath
// differs, to match where this file is mounted.
import { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    default: new BuiltInAgent({ model: "openai/gpt-6-luna" }),
  },
});

// Single-route: only POST needed, no catch-all [...path] required
const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-adapter-single",
  mode: "single-route",
});

export { handler as POST };
