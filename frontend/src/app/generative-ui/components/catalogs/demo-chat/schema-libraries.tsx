"use client";

/**
 * Catalogs › Pick a schema library. The page publishes only the `props:` line
 * for each library; the catalog around them (ids, component, description) is
 * harness code so both lines can run side by side. The two `props` values are
 * verbatim.
 */
import { z } from "zod";
import * as v from "valibot";
import { toStandardJsonSchema } from "@valibot/to-json-schema";
import { createGenerativeUI } from "@copilotkit/react-core/v2/generative-ui";

import { StandInProductCard } from "../../_shared/stand-ins";

export const schemaLibrariesUI = createGenerativeUI({
  id: "harness/schema-libraries@1",
  components: {
    ZodProduct: {
      component: StandInProductCard,
      description: "A product card whose props are declared with zod.",
      props: z.object({ name: z.string(), price: z.number() }),
    },
    ValibotProduct: {
      component: StandInProductCard,
      description: "A product card whose props are declared with Valibot.",
      props: toStandardJsonSchema(v.object({ name: v.string(), price: v.number() })),
    },
  },
});
