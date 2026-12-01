"use client";

/**
 * State and actions › Keep what the user types. The page publishes the
 * `CheckoutForm: { … writable: ["email"] }` entry and the React component,
 * both verbatim below. The catalog around the entry (named `shopUI`, as the
 * component's type refers to it) is harness code.
 */
import { z } from "zod";
import {
  createGenerativeUI,
  type GenerativeUIComponentProps,
} from "@copilotkit/react-core/v2/generative-ui";

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  components: {
    //#region entry
    CheckoutForm: {
      component: CheckoutForm,
      props: z.object({ email: z.string().optional() }),
      writable: ["email"],
    },
    //#endregion
  },
});

//#region component
function CheckoutForm({ email, setEmail }: GenerativeUIComponentProps<typeof shopUI, "CheckoutForm">) {
  return <input value={email ?? ""} onChange={(event) => setEmail(event.target.value)} />;
}
//#endregion
