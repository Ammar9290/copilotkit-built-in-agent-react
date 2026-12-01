import { RouteHeader } from "@/components/route-header";
import { SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/components/state-and-actions" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Wiring generated UI into the app. A catalog can declare{" "}
          <code>state</code> that the app fills with{" "}
          <code>useGenerativeUIState</code> and that <code>bind</code>{" "}
          selectors map onto props the agent never sets;{" "}
          <code>functions</code> with a handler mounted by{" "}
          <code>useGenerativeUIFunction</code> run app code when a component
          fires a matching event; an event that matches no function becomes a
          user message to the agent; and <code>writable</code> props give the
          component a setter whose value the agent can no longer overwrite.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "[App state] Show ProductCards for productId p1 'Trail Runner' and p2 'City Sneaker'",
              "[Function on click] Show a ProductCard for productId p3 named Track Spike",
              "[Click to agent] Show the Starter (9), Team (29) and Enterprise (99) plans as PlanCards",
              "[Writable input] Show a CheckoutForm with email jane@example.com",
            ]}
            expect={
              <>
                App state: each card reads <code>In cart: 0</code>; pressing{" "}
                <code>App: add p1</code> changes the p1 card to 1 with no agent
                turn. Function: pressing the card&apos;s &quot;Add to cart&quot;
                adds <code>p3 × 1</code> to the cart box, and no user message
                appears. Click to agent: &quot;Choose Team&quot; posts a visible
                user message and the agent replies. Writable: edit the input,
                then ask &quot;change the email to bob@example.com&quot; — your
                typed value stays.
              </>
            }
            fail="In cart never changes (state not provided), Add to cart shows an alert with an error (no handler mounted), or a click does nothing."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/generative-ui/components/state-and-actions/demo-chat/page.tsx" },
            { file: "frontend/src/app/generative-ui/components/state-and-actions/demo-chat/state-catalog.tsx" },
            { file: "frontend/src/app/generative-ui/components/state-and-actions/demo-chat/functions-catalog.tsx" },
            { file: "frontend/src/app/generative-ui/components/state-and-actions/demo-chat/agent-event-catalog.tsx" },
            { file: "frontend/src/app/generative-ui/components/state-and-actions/demo-chat/writable-catalog.tsx" },
          ]}
        />
      </Panel>

      <Callout tone="warn" title="Discrepancies and harness changes">
        <ul className="space-y-1.5">
          <li>
            · Each section defines its own <code>shopUI</code>, so each is its
            own variant and file; imports of <code>z</code> and{" "}
            <code>createGenerativeUI</code> were added where the snippet
            omits them.
          </li>
          <li>
            · <code>Cart</code> (with <code>addItem</code>) and the state
            section&apos;s <code>ProductCard</code> are never defined
            (stand-ins). The send-to-agent and writable sections publish only
            a catalog fragment; the catalogs and <code>PlanCard</code> around
            them are harness code.
          </li>
          <li>
            · The agent does not know the app&apos;s product ids, so prompts
            name them. The page notes the agent cannot see state unless also
            given via <code>useAgentContext</code>; that is not added here.
          </li>
          <li>
            · Browser-computed values (<code>formatString</code>,{" "}
            <code>calc</code>, <code>series</code>, checks) are exercised by the
            &quot;Dynamic values&quot; samples in the Standard catalog gallery.
          </li>
        </ul>
      </Callout>
    </>
  );
}
