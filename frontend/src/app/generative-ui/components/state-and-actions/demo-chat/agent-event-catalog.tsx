"use client";

/**
 * State and actions › Send a click to the agent. The page publishes only the
 * `events: { onChoose: … }` block (verbatim below). The catalog id, the
 * `PlanCard` component and its description are harness code, so the event
 * has a component to live on.
 */
import { z } from "zod";
import {
  createGenerativeUI,
  type GenerativeUIComponentProps,
} from "@copilotkit/react-core/v2/generative-ui";

/** Stand-in component: a plan with a "Choose" button that fires `onChoose`. */
function PlanCard({ plan, price, onChoose }: GenerativeUIComponentProps<typeof plansUI, "PlanCard">) {
  return (
    <article className="rounded-lg border border-slate-200 p-3 text-sm dark:border-slate-700">
      <h4 className="font-semibold">{plan}</h4>
      <p>${price} / month</p>
      <button
        type="button"
        data-testid="choose-plan"
        className="mt-2 rounded bg-slate-900 px-2 py-1 text-xs text-white"
        onClick={() => void onChoose?.({ plan })}
      >
        Choose {plan}
      </button>
    </article>
  );
}

export const plansUI = createGenerativeUI({
  id: "harness/plans@1",
  components: {
    PlanCard: {
      component: PlanCard,
      description: "One pricing plan with a button that lets the user pick it.",
      props: z.object({ plan: z.string(), price: z.number() }),
      //#region events
      events: {
        onChoose: {
          description: "The user picked a plan",
          parameters: z.object({ plan: z.string() }),
        },
      },
      //#endregion
    },
  },
});
