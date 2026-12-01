"use client";

import { useMemo, useState } from "react";
import { z } from "zod";
import { createGenerativeUI, exportA2UICatalog } from "@copilotkit/react-core/v2/generative-ui";

import { Panel } from "../../_shared/stand-ins";
import { appUI } from "./combine";

//#region parameter-order
// Catalogs › Positional parameter order, verbatim (`Panel` is a stand-in).
const ui = createGenerativeUI({
  id: "acme/panel@1",
  components: {
    Panel: {
      component: Panel,
      props: z.object({ title: z.string(), color: z.string().optional() }),
      slots: { children: "multiple" },
      parameterOrder: ["title", "children"],
    },
  },
});
//#endregion

//#region functions
// Catalogs › Who may call a function. The page publishes only the
// `functions: { … }` block; the catalog around it is harness code.
const functionsUI = createGenerativeUI({
  id: "harness/functions@1",
  functions: {
    addToCart: { parameters: z.object({ productId: z.string() }), allowedCallers: "rendererOrAgent", returnType: "object" },
    track: { parameters: z.object({ event: z.string() }), returnType: "void" },
    reload: { parameters: z.object({}), allowedCallers: "agentOnly" },
  },
  components: {},
});
//#endregion

/**
 * Catalogs › Export the catalog for other A2UI tools.
 *
 * The page writes the export to disk with `fs.writeFileSync`, which a browser
 * cannot do; this view shows the same JSON instead (harness change). The
 * call itself is as published.
 */
export function ExportView() {
  const [which, setWhich] = useState<"app" | "panel" | "functions">("app");
  const json = useMemo(() => {
    //#region export
    const catalog = exportA2UICatalog(appUI, { title: "Acme app" });
    //#endregion
    const picked =
      which === "app"
        ? catalog
        : which === "panel"
          ? exportA2UICatalog(ui)
          : exportA2UICatalog(functionsUI);
    return JSON.stringify(picked, null, 2);
  }, [which]);

  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 gap-2 p-2 text-xs">
        {(
          [
            ["app", "appUI (Combine catalogs)"],
            ["panel", "Panel with parameterOrder"],
            ["functions", "functions with allowedCallers"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setWhich(id)}
            className={`rounded border px-2 py-1 ${which === id ? "border-[var(--accent)] text-[var(--accent)]" : "border-slate-300"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <pre
        data-testid="catalog-export"
        className="min-h-0 flex-1 overflow-auto bg-slate-50 p-3 text-xs dark:bg-slate-900"
      >
        {json}
      </pre>
    </div>
  );
}
