/**
 * HARNESS AGENT — not doc code.
 *
 * Every trimming mechanism on the Message history page changes what reaches
 * the agent, which no model reply would reliably reveal. This agent replies
 * with exactly what it received: how many messages, and each one's role and
 * first words. No model, no key.
 *
 * Reused as the AG-UI-over-HTTP target for the Self-managed agents page (see
 * app/api/ag-ui-echo-server), where `label` tells you which agent answered.
 */
import {
  AbstractAgent,
  EventType,
  type BaseEvent,
  type Message,
  type RunAgentInput,
} from "@ag-ui/client";
import { Observable } from "rxjs";

function summarize(message: Message): string {
  const content =
    "content" in message && typeof message.content === "string"
      ? message.content
      : "";
  const extra =
    message.role === "assistant" && message.toolCalls?.length
      ? ` [toolCalls: ${message.toolCalls.map((c) => c.function.name).join(", ")}]`
      : "";
  const snippet = content.length > 40 ? `${content.slice(0, 40)}…` : content;
  return `${message.role}: ${snippet || "(no text)"}${extra}`;
}

export function describeInput(input: RunAgentInput, label?: string): string {
  const prefix = label ? `[${label}] ` : "";
  const lines = input.messages.map((m, i) => `${i + 1}. ${summarize(m)}`);
  return `${prefix}Received ${input.messages.length} message(s):\n\n${lines.join("\n")}`;
}

export class MessageCountAgent extends AbstractAgent {
  constructor(private label?: string) {
    super();
  }

  // The runtime runs a clone; keep the label on it (see the Write your own
  // AG-UI agent page).
  override clone(): MessageCountAgent {
    const copy = super.clone() as MessageCountAgent;
    copy.label = this.label;
    return copy;
  }

  run(input: RunAgentInput): Observable<BaseEvent> {
    return new Observable<BaseEvent>((subscriber) => {
      const { threadId, runId } = input;
      const messageId = crypto.randomUUID();
      subscriber.next({ type: EventType.RUN_STARTED, threadId, runId });
      subscriber.next({ type: EventType.TEXT_MESSAGE_START, messageId, role: "assistant" });
      subscriber.next({
        type: EventType.TEXT_MESSAGE_CONTENT,
        messageId,
        delta: describeInput(input, this.label),
      });
      subscriber.next({ type: EventType.TEXT_MESSAGE_END, messageId });
      subscriber.next({ type: EventType.RUN_FINISHED, threadId, runId });
      subscriber.complete();
    });
  }
}
