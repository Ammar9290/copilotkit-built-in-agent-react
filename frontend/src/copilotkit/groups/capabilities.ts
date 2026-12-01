import "server-only";

import type { AbstractAgent } from "@ag-ui/client";

import { advancedConfigurationAgents } from "../capabilities/advanced-configuration";
import { modelSelectionAgents } from "../capabilities/model-selection";
import { serverToolsAgent } from "../capabilities/server-tools";
import { subagentsAgent } from "../capabilities/subagents";

/**
 * Agents on the SHARED runtime (/api/copilotkit) for: Agent capabilities + Built-in Agent integration pages.
 * Keys are agent ids. Merged into copilotkit/agents.ts — edit only this file.
 *
 * The MCP Servers samples are NOT here: they live on their own runtimes
 * (`/api/copilotkit-mcp-servers`, `/api/copilotkit-mcp-clients`) so a stopped
 * MCP server never affects any other route.
 */
export const agents: Record<string, AbstractAgent> = {
  subagents: subagentsAgent,
  "server-tools": serverToolsAgent,
  ...modelSelectionAgents,
  ...advancedConfigurationAgents,
};
