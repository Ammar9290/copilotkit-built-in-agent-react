// Deploy to any runtime › Next.js App Router › Multi-route, as published
// (the page titles it `app/api/copilotkit/[...path]/route.ts`). Only basePath
// differs, to match where this file is mounted.
import { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    default: new BuiltInAgent({ model: "openai/gpt-6-luna" }),
  },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-adapter-multi",
});

// Export every method used by the multi-route Runtime.
export { handler as GET, handler as POST, handler as PATCH, handler as DELETE };
