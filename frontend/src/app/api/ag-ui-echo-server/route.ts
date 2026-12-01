import type { BaseEvent, RunAgentInput } from "@ag-ui/client";

import { MessageCountAgent } from "@/copilotkit/backend/message-count-agent";

/**
 * HARNESS AG-UI SERVER — not doc code, and deliberately NOT a CopilotKit
 * runtime.
 *
 * Self-managed agents and the local-dev agent option connect the browser
 * straight to an AG-UI endpoint you host. The pages point at
 * `https://agents.example.com/support` and `http://localhost:8000`, neither of
 * which exists here, so this route stands in: it accepts an AG-UI
 * `RunAgentInput` POST and streams the MessageCountAgent's events back as SSE,
 * which is all `HttpAgent` needs.
 *
 * `?label=` names the agent in its reply, so the precedence rule on the
 * Self-managed agents page (selfManagedAgents wins a key collision) is visible.
 */
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const label = new URL(request.url).searchParams.get("label") ?? "ag-ui-echo-server";
  const input = (await request.json()) as RunAgentInput;
  const agent = new MessageCountAgent(label);

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      agent.run(input).subscribe({
        next: (event: BaseEvent) =>
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`)),
        error: (err) => controller.error(err),
        complete: () => controller.close(),
      });
    },
  });

  return new Response(body, {
    headers: {
      "content-type": "text/event-stream",
      "cache-control": "no-cache",
    },
  });
}
