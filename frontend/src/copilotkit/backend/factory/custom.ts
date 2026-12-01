/**
 * Factory mode › Quick Start › Custom tab, as published, minus the runtime and
 * handler half (served by the shared runtime as `factory-custom`). The only
 * edit is `export` on `agent`.
 *
 * `https://your-llm-api.com/chat` is the doc's placeholder and is kept: every
 * run against this agent is EXPECTED to fail at the fetch. It is here to show
 * how a failure inside a custom factory surfaces (RUN_ERROR), not to chat.
 */
import { BuiltInAgent } from "@copilotkit/runtime/v2";
import { EventType, type BaseEvent } from "@ag-ui/client";

export const agent = new BuiltInAgent({
  type: "custom",
  factory: async function* ({ input, abortSignal }) {
    const response = await fetch("https://your-llm-api.com/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: input.messages }),
      signal: abortSignal,
    });

    const reader = response.body!.getReader();
    const decoder = new TextDecoder();
    const messageId = crypto.randomUUID();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      yield {
        type: EventType.TEXT_MESSAGE_CHUNK,
        role: "assistant",
        messageId,
        delta: decoder.decode(value),
      } as BaseEvent;
    }
  },
});
