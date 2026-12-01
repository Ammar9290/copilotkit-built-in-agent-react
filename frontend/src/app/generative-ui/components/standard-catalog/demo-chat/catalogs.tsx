"use client";

// Standard catalog › Add your own components / Drop components / Replace a
// component (React tabs). Each published snippet declares its own `appUI`;
// they are kept apart here under the region markers and renamed on export
// only (extendUI / omitUI / overrideUI), so all three can be mounted.
// `ProductCard` and `productSchema` are used but never defined on the page:
// labelled stand-ins.
import { productSchema, StandInProductCard as ProductCard } from "../../_shared/stand-ins";

//#region extend
import { createGenerativeUI, standardUI } from "@copilotkit/react-core/v2/generative-ui";

const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI],
  components: {
    ProductCard: { component: ProductCard, props: productSchema },
  },
});
//#endregion
export { appUI as extendUI };

//#region omit
const omitAppUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI.omit(["Map", "Video", "HtmlView"])],
  components: {},
});
//#endregion
export { omitAppUI as omitUI };

//#region override
import { type GenerativeUIComponentProps } from "@copilotkit/react-core/v2/generative-ui";

function MyCard({ children }: GenerativeUIComponentProps<typeof standardUI, "Card">) {
  return <div className="rounded-2xl border p-6 shadow-sm">{children}</div>;
}

const overrideAppUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI],
  overrides: { Card: { component: MyCard } },
  components: {},
});
//#endregion
export { overrideAppUI as overrideUI };
