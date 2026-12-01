"use client";

// Catalogs › Combine catalogs (React tab), verbatim. `cartUI` and `Hero` are
// used but never defined on the page: they come from the labelled stand-ins.
// The snippet also uses `z` without importing it; the import is added.
import { z } from "zod";

import { cartUI, Hero } from "../../_shared/stand-ins";

//#region combine
import { createGenerativeUI, standardUI } from "@copilotkit/react-core/v2/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI, cartUI],
  components: { Hero: { component: Hero, props: z.object({ title: z.string() }) } },
});
//#endregion
