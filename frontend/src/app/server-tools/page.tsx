import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const MULTIPLE = `const searchDocs = defineTool({
  name: "searchDocs",
  description: "Search the documentation for relevant articles",
  parameters: z.object({
    query: z.string().describe("The search query"),
  }),
  execute: async ({ query }) => {
    const results = await search(query);
    return { results, count: results.length };
  },
});

const createTicket = defineTool({
  name: "createTicket",
  description: "Create a support ticket",
  parameters: z.object({
    title: z.string().describe("Ticket title"),
    priority: z.enum(["low", "medium", "high"]).describe("Ticket priority"),
    description: z.string().describe("Detailed description of the issue"),
  }),
  execute: async ({ title, priority, description }) => {
    const ticket = await db.tickets.create({ title, priority, description });
    return { ticketId: ticket.id, status: "created" };
  },
});

const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  tools: [searchDocs, createTicket],
  maxSteps: 2
});`;

const NESTED = `const bookFlight = defineTool({
  name: "bookFlight",
  description: "Search for and book flights",
  parameters: z.object({
    trip: z.object({
      origin: z.string().describe("Origin airport code (e.g., SFO)"),
      destination: z.string().describe("Destination airport code (e.g., JFK)"),
      date: z.string().describe("Departure date in YYYY-MM-DD format"),
    }),
    passengers: z.array(
      z.object({
        name: z.string(),
        seatPreference: z.enum(["window", "middle", "aisle"]).optional(),
      })
    ).describe("List of passengers"),
    class: z.enum(["economy", "business", "first"]).default("economy"),
  }),
  execute: async ({ trip, passengers, class: seatClass }) => {
    const flights = await searchFlights(trip, seatClass);
    return { flights, passengerCount: passengers.length };
  },
});`;

const ERRORS = `const getUser = defineTool({
  name: "getUser",
  description: "Look up a user by email",
  parameters: z.object({
    email: z.string().email().describe("The user's email address"),
  }),
  execute: async ({ email }) => {
    const user = await db.users.findByEmail(email);
    if (!user) {
      throw new Error(\`No user found with email: \${email}\`);
    }
    return { id: user.id, name: user.name, role: user.role };
  },
});`;

const MULTI_STEP = `const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  maxSteps: 5,
  tools: [searchDocs, createTicket, getUser],
});`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/server-tools" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Tools whose bodies run in the runtime process. <code>defineTool</code>{" "}
          pairs a Standard Schema validator (Zod here) with an{" "}
          <code>execute</code> function, and the array goes on the agent&apos;s
          constructor — so the tool belongs to the agent, not to the page, and
          its implementation never reaches the browser. The call itself still
          streams to the client, which is why a render-only registration can
          give it UI.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["What is the weather in Paris?"]}
            expect={
              <>
                A <code>[data-testid=&quot;server-tool-call&quot;]</code> row for{" "}
                <code>getWeather</code> goes ⏳ → ✓ with{" "}
                <code>{`{ temperature: 72, condition: "sunny", location: "Paris" }`}</code>
                , then the agent replies that it is 72 degrees and sunny.
              </>
            }
            fail="No tool row and an answer from the model's own knowledge; or the row completes and no reply follows (maxSteps back at its default of 1)."
          />
        </div>
      </Panel>

      <Panel
        title="The tool, and the agent carrying it"
        description="The page's “Defining a tool” sample, unchanged, registered on the shared runtime as server-tools."
      >
        <SourceCode file="frontend/src/copilotkit/capabilities/server-tools.ts" region="define-tool" />
      </Panel>

      <Panel title="The demo">
        <SourceCode file="frontend/src/app/server-tools/demo-chat/page.tsx" />
      </Panel>

      <Callout tone="warn" title="maxSteps: 2 is load-bearing">
        <code>maxSteps</code> defaults to 1: one model call, and the run ends
        the moment the tool returns. The second step is the model speaking about
        the result. The sample&apos;s inline comment says as much.
      </Callout>

      <Panel
        title="Samples shown, not run"
        description="Verbatim. Each calls helpers the page never defines — search(), db.tickets, searchFlights(), db.users — so there is nothing to execute them against."
      >
        <div className="space-y-4">
          <CodeBlock code={MULTIPLE} filename="Multiple tools — as published" language="ts" />
          <CodeBlock code={NESTED} filename="Complex Zod schemas — as published" language="ts" />
          <CodeBlock code={ERRORS} filename="Error handling — as published" language="ts" />
          <CodeBlock code={MULTI_STEP} filename="Multi-step tool calling — as published" language="ts" />
        </div>
      </Panel>

      <Callout tone="info" title="Rules the page states, worth checking when a tool misbehaves">
        <ul className="space-y-1.5">
          <li>
            · <code>parameters</code> must be a validator, not a JSON Schema
            object — a plain object throws during schema conversion.
          </li>
          <li>
            · <code>AGUISendStateSnapshot</code> / <code>AGUISendStateDelta</code>{" "}
            are reserved; a server tool also shadows a frontend tool of the same
            name.
          </li>
          <li>
            · Return plain JSON: anything <code>JSON.stringify</code> rejects
            reaches the model as a placeholder string.
          </li>
          <li>
            · A <code>factory</code> agent ignores <code>tools</code> — the
            factory has to pass them into its own model call.
          </li>
        </ul>
      </Callout>
    </>
  );
}
