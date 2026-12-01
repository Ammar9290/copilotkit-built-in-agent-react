import "server-only";

// Ported from the showcase (CopilotKit showcase/integrations/built-in-agent/src/lib/factory/agentic-chat-factory.ts).
// Harness change: the showcase's aimock header-forwarding (`forwardingFetch`) is dropped.

import { BuiltInAgent, convertInputToTanStackAI } from "@copilotkit/runtime/v2";
import { chat } from "@tanstack/ai";
import { openaiText } from "./openai-text";
import { DEMO_AGENT_LOOP_STRATEGY } from "./demo-stream";

/**
 * System prompt for the `agentic_chat` named agent.
 *
 * Byte-for-byte the LGP reference (`langgraph-python/src/agents/agentic_chat.py`,
 * `system_prompt="You are a helpful, concise assistant."`). The demo is
 * prompt-only — no backend tools; the frontend may inject frontend tools at
 * runtime, which `convertInputToTanStackAI` surfaces via `input.tools`.
 */
const AGENTIC_CHAT_SYSTEM_PROMPT = "You are a helpful, concise assistant.";

/**
 * Built-in agent backing the `agentic-chat` demo — the minimum-viable chat
 * surface. Registered under the named-agent id `agentic_chat` so the
 * byte-identical LGP frontend (`agent="agentic_chat"`) resolves to it in the
 * runtime's single-route agent registry.
 */
export function createAgenticChatAgent() {
  return new BuiltInAgent({
    type: "tanstack",
    factory: ({ input, abortController }) => {
      const { messages, systemPrompts } = convertInputToTanStackAI(input);
      return chat({
        adapter: openaiText("gpt-6-luna"),
        messages,
        systemPrompts: [AGENTIC_CHAT_SYSTEM_PROMPT, ...systemPrompts],
        tools: [],
        abortController,
        agentLoopStrategy: DEMO_AGENT_LOOP_STRATEGY,
      });
    },
  });
}
