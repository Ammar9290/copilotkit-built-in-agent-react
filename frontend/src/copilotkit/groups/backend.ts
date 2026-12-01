import "server-only";

import type { AbstractAgent } from "@ag-ui/client";
import { BuiltInAgent } from "@copilotkit/runtime/v2";

import { agent as factoryAisdk } from "../backend/factory/aisdk";
import { agent as factoryAisdkContext } from "../backend/factory/aisdk-context";
import { agent as factoryAisdkProps } from "../backend/factory/aisdk-props";
import { agent as factoryAisdkReasoning } from "../backend/factory/aisdk-reasoning";
import { agent as factoryAisdkTools } from "../backend/factory/aisdk-tools";
import { agent as factoryCustom } from "../backend/factory/custom";
import { agent as factoryCustomTools } from "../backend/factory/custom-tools";
import { agent as factoryTanstack } from "../backend/factory/tanstack";
import { agent as factoryTanstackContext } from "../backend/factory/tanstack-context";
import { agent as factoryTanstackTools } from "../backend/factory/tanstack-tools";
import { MessageCountAgent } from "../backend/message-count-agent";
import { lastTurnOnly, TrimHistoryMiddleware } from "../backend/trim-history";

/**
 * Agents on the SHARED runtime (/api/copilotkit) for: Backend › Runtime, Debugging › Inspector.
 * Keys are agent ids. Merged into copilotkit/agents.ts — edit only this file.
 *
 * Pages whose doc code publishes a whole runtime route (custom AG-UI agent,
 * AgentRunner, Copilot Runtime, Deploy to any runtime, Authentication) have
 * their own `app/api/copilotkit-*` routes instead.
 */

// Message history › "Trim inside the runtime": the page attaches the
// middleware to an HttpAgent; here it is attached to the harness's
// message-counting agent so the effect is visible in the reply.
const messageCountTrimmed = new MessageCountAgent("runtime middleware");
messageCountTrimmed.use(new TrimHistoryMiddleware(lastTurnOnly));

export const agents: Record<string, AbstractAgent> = {
  // Use any model router (factory mode) — one agent per sample on the page.
  "factory-aisdk": factoryAisdk,
  "factory-tanstack": factoryTanstack,
  "factory-custom": factoryCustom,
  "factory-aisdk-tools": factoryAisdkTools,
  "factory-tanstack-tools": factoryTanstackTools,
  "factory-custom-tools": factoryCustomTools,
  "factory-aisdk-reasoning": factoryAisdkReasoning,
  "factory-aisdk-context": factoryAisdkContext,
  "factory-tanstack-context": factoryTanstackContext,
  "factory-aisdk-props": factoryAisdkProps,

  // Connect AG-UI agents — the page's samples address `research-agent`.
  "research-agent": new BuiltInAgent({ model: "openai:gpt-6-luna" }),

  // Message history — harness agents that report what they received.
  "message-count": new MessageCountAgent(),
  "message-count-trimmed": messageCountTrimmed,
};
