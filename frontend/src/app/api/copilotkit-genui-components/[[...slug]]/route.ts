// Components and surfaces › Try it › "Add the runtime and an agent" (React tab),
// as published: a built-in agent in factory mode calling the model through
// TanStack AI, forwarding the run's tools (render_ui) and system prompts (the
// guide) to the model.
//
// One harness change: `basePath`. The doc mounts this at `/api/copilotkit`,
// which in this repo already serves the Quickstart's agent, so every
// Components and surfaces demo points its own provider here instead.
//
// Doc bug kept as published: `chat({...})` has no `threadId`. @tanstack/ai
// 1.0.1 types it as required (tsc TS2345) and throws "chat() needs a
// threadId" at runtime, so runs through this agent are expected to fail.
// Fix (not applied): add `threadId: input.threadId`.

import { chat } from "@tanstack/ai";
import { openaiText } from "@tanstack/ai-openai";
import {
  BuiltInAgent,
  convertInputToTanStackAI,
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  type: "tanstack",
  factory: ({ input, abortController }) => {
    const { messages, systemPrompts, tools } = convertInputToTanStackAI(input);
    return chat({
      adapter: openaiText("gpt-6-luna"),
      messages,
      systemPrompts: [
        "You are a helpful assistant. When a visual answer helps, render it with generative UI.",
        ...systemPrompts,
      ],
      tools,
      abortController,
    });
  },
});

const runtime = new CopilotRuntime({
  agents: { default: agent },
  runner: new InMemoryAgentRunner(),
});

// Harness glue: the doc's basePath is "/api/copilotkit".
const handler = createCopilotRuntimeHandler({ runtime, basePath: "/api/copilotkit-genui-components" });

export const GET = handler;
export const POST = handler;
