import "server-only";

import type { AbstractAgent } from "@ag-ui/client";
import { BuiltInAgent } from "@copilotkit/runtime/v2";

import { createAgenticChatAgent } from "../chat/agentic-chat-factory";
import {
  createAgenticChatReasoningAgent,
  createReasoningDefaultRenderAgent,
} from "../chat/reasoning-factory";
import { createBuiltInAgent } from "../chat/tanstack-factory";

/**
 * Agents on the SHARED runtime (/api/copilotkit) for: Basics › Chat (owned by the Chat section).
 * Keys are agent ids. Merged into copilotkit/agents.ts — edit only this file.
 *
 * Ids and factories mirror the showcase's `src/app/api/copilotkit/route.ts`,
 * which the Chat pages' "Code" tabs embed. The showcase-only wrapping of that
 * route (aimock header forwarding, CVDIAG, probe compat) is not reproduced.
 */
export const agents: Record<string, AbstractAgent> = {
  // Prebuilt Components / CopilotChat — agentic-chat demo.
  agentic_chat: createAgenticChatAgent(),

  // CopilotSidebar / CopilotPopup / CSS / Slots demos — the showcase's
  // generic TanStack agent (server tools + state tools + sub-agent tools).
  "prebuilt-sidebar": createBuiltInAgent(),
  "prebuilt-popup": createBuiltInAgent(),
  "chat-customization-css": createBuiltInAgent(),
  "chat-slots": createBuiltInAgent(),

  // Reasoning Messages / Reasoning — reasoning-capable Responses-API agents.
  "reasoning-custom": createAgenticChatReasoningAgent(),
  "reasoning-default": createReasoningDefaultRenderAgent(),

  // Multimodal Attachments — the page's snippets target `agentId="my-agent"`
  // and publish no agent; a Quickstart-style classic BuiltInAgent stands in.
  "my-agent": new BuiltInAgent({ model: "openai:gpt-6-luna" }),
};
