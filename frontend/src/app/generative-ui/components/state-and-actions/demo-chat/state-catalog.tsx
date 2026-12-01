"use client";

// State and actions › Show live app state (React tab), verbatim: the catalog
// (`app/catalog.tsx`) and `CartState`. The page never imports `z` /
// `createGenerativeUI` in this snippet or defines `ProductCard` and `Cart`;
// imports are added, the component and cart are labelled stand-ins.
import { z } from "zod";
import { createGenerativeUI } from "@copilotkit/react-core/v2/generative-ui";

import { StandInProductCard as ProductCard, type Cart } from "../../_shared/stand-ins";

//#region catalog
const cartSchema = z.object({
  items: z.array(z.object({ productId: z.string(), quantity: z.number() })),
});

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  state: { cart: cartSchema },
  components: {
    ProductCard: {
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string(), inCart: z.number() }),
      bind: {
        inCart: (state, { productId }) =>
          state.cart.items.find((item) => item.productId === productId)?.quantity ?? 0,
      },
    },
  },
});
//#endregion

//#region cart-state
import { useGenerativeUIState } from "@copilotkit/react-core/v2/generative-ui";

export function CartState({ cart }: { cart: Cart }) {
  useGenerativeUIState(shopUI, "cart", { items: cart.items });
  return null;
}
//#endregion
