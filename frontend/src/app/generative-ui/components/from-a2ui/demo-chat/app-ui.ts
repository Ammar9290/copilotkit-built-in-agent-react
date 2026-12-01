"use client";

// Adopt from A2UI › Convert a custom catalog › After (React tab), verbatim.
// `Airport`, `Arrow` and `z` are used but not defined or imported on the
// page: the components are labelled stand-ins and the zod import is added.
import { z } from "zod";

import { Airport, Arrow } from "../../_shared/stand-ins";

//#region after
import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/react-core/v2/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});
//#endregion
