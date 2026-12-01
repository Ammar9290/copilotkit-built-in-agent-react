import { MODEL_TABLE } from "../_demo/model-table";

import { ModelPicker } from "./sections";

/**
 * Every specifier on the page, picked from a dropdown.
 *
 * A server component so it can report which provider keys are configured —
 * only booleans cross to the client, never a key. `force-dynamic` because env
 * is read per request; prerendering would freeze whatever was set at build.
 */
export const dynamic = "force-dynamic";

export default function Page() {
  const configured = Object.fromEntries(
    MODEL_TABLE.map(({ envVar }) => [envVar, Boolean(process.env[envVar])]),
  );

  return <ModelPicker configured={configured} />;
}
