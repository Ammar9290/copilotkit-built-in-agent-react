import "server-only";

import type { AbstractAgent } from "@ag-ui/client";

import {
  frontendToolsAgent,
  frontendToolsFactoryAgent,
} from "../basics-more/frontend-tools-agents";

/**
 * Agents on the SHARED runtime (/api/copilotkit) for: Getting Started extras, Basics › Threads, Frontend tools.
 * Keys are agent ids. Merged into copilotkit/agents.ts — edit only this file.
 *
 * The Threads routes are not here: they need Intelligence, which lives on
 * their own runtime at /api/copilotkit-threads.
 */
export const agents: Record<string, AbstractAgent> = {
  // The id the Frontend Tools demo binds to (`agent="frontend_tools"`).
  frontend_tools: frontendToolsAgent,
  // The id the showcase's async frontend-tool demo binds to.
  "frontend-tools-async": frontendToolsFactoryAgent,
};
