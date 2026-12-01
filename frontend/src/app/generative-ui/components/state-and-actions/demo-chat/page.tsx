"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

import { CartView, PRODUCTS, useCart } from "../../_shared/stand-ins";
import { GENUI_RUNTIME_URL, PageWithChat, VariantDemo } from "../../_shared/variant-demo";
import { plansUI } from "./agent-event-catalog";
import { CartActions, shopUI as functionsUI } from "./functions-catalog";
import { CartState, shopUI as stateUI } from "./state-catalog";
import { shopUI as writableUI } from "./writable-catalog";

/** Harness: the cart (app state) plus buttons that change it outside the agent. */
function StateVariant() {
  const cart = useCart();
  return (
    <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: stateUI }}>
      <CartState cart={cart} />
      <PageWithChat
        page={
          <CartView cart={cart}>
            <div className="mt-2 flex gap-2">
              {PRODUCTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  data-testid={`app-add-${p.id}`}
                  onClick={() => cart.addItem(p.id, 1)}
                  className="rounded border border-slate-300 px-2 py-0.5"
                >
                  App: add {p.id}
                </button>
              ))}
            </div>
          </CartView>
        }
        chat={<CopilotChat />}
      />
    </CopilotKitProvider>
  );
}

function FunctionsVariant() {
  const cart = useCart();
  return (
    <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: functionsUI }}>
      <CartActions cart={cart} />
      <PageWithChat page={<CartView cart={cart} />} chat={<CopilotChat />} />
    </CopilotKitProvider>
  );
}

/**
 * State and actions. Each section of the page publishes its own `shopUI`, so
 * each is a variant with its own provider (the page's provider line, harness
 * glue: runtimeUrl).
 */
export default function DemoPage() {
  return (
    <DemoFrame parentPath="/generative-ui/components/state-and-actions" subtitle="state · bind · functions · events · writable">
      <VariantDemo
        variants={[
          {
            id: "state",
            label: "App state (bind)",
            note: "ProductCard.inCart is bound to the cart; the agent never sets it. Use the App: add buttons and watch the cards.",
            render: () => <StateVariant />,
          },
          {
            id: "functions",
            label: "Function on click",
            note: "onAddToCart calls the addToCart function in the browser: the cart changes, no message goes to the agent.",
            render: () => <FunctionsVariant />,
          },
          {
            id: "agent-event",
            label: "Click to agent",
            note: "onChoose matches no function, so a click becomes a user message and starts a run.",
            render: () => (
              <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: plansUI }}>
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
          {
            id: "writable",
            label: "Writable input",
            note: "CheckoutForm.email is writable: what you type is kept against later agent updates.",
            render: () => (
              <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: writableUI }}>
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
        ]}
      />
    </DemoFrame>
  );
}
