import "server-only";

import { BuiltInAgent } from "@copilotkit/runtime/v2";

import { agents as backend } from "./groups/backend";
import { agents as basicsMore } from "./groups/basics-more";
import { agents as capabilities } from "./groups/capabilities";
import { agents as chat } from "./groups/chat";
import { agents as genuiComponents } from "./groups/genui-components";
import { agents as genuiMain } from "./groups/genui-main";
import { agents as interactivity } from "./groups/interactivity";

/**
 * Every agent the shared runtime (`/api/copilotkit`) serves.
 *
 * `default` is the Quickstart's agent, verbatim. Pages whose lesson is
 * constructor config register extra agents under their own ids in
 * `./groups/<section>.ts`; those records are merged here. Pages whose doc code
 * publishes its own runtime route have one under `app/api/copilotkit-<demo>/`.
 */

//#region default-agent
const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
});
//#endregion

export const agents = {
  default: builtInAgent,
  ...chat,
  ...basicsMore,
  ...interactivity,
  ...genuiMain,
  ...genuiComponents,
  ...capabilities,
  ...backend,
};
