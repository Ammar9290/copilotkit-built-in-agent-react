import "server-only";

//#region define-tool
import { BuiltInAgent, defineTool } from "@copilotkit/runtime/v2";
import { z } from "zod";

const getWeather = defineTool({
  name: "getWeather",
  description: "Get the current weather for a location",
  parameters: z.object({
    location: z.string().describe("The location's name"),
  }),
  execute: async ({ location }) => {
    // Your implementation here
    return { temperature: 72, condition: "sunny", location };
  },
});

const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  tools: [getWeather],
  maxSteps: 2                   //Important for tool calls
});
//#endregion

/**
 * Server Tools — the page's "Defining a tool" sample, unchanged, served on the
 * shared runtime as `server-tools`.
 *
 * The page's other samples (`searchDocs`, `createTicket`, `bookFlight`,
 * `getUser`) call `search()`, `db.tickets`, `searchFlights()` and `db.users`,
 * which the page never defines, so they are shown on the route as code only.
 */
export { builtInAgent as serverToolsAgent };
