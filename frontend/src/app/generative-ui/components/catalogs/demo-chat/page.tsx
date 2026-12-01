"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

import { GENUI_RUNTIME_URL, VariantDemo } from "../../_shared/variant-demo";
import { shopUI } from "./catalog";
import { appUI } from "./combine";
import { ExportView } from "./export-view";
import { schemaLibrariesUI } from "./schema-libraries";

/**
 * Catalogs. Each variant mounts the provider line the page publishes
 * (`<CopilotKitProvider runtimeUrl generativeUI={{ ui }}>`) with a different
 * catalog. Harness glue: `runtimeUrl`, and the variant switcher.
 */
export default function DemoPage() {
  return (
    <DemoFrame parentPath="/generative-ui/components/catalogs" subtitle="createGenerativeUI · extends · exportA2UICatalog">
      <VariantDemo
        variants={[
          {
            id: "shop",
            label: "shopUI",
            note: "Create a catalog: ProductGrid + ProductCard only.",
            render: () => (
              <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: shopUI }}>
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
          {
            id: "combine",
            label: "appUI (extends)",
            note: "Combine catalogs: standardUI + cartUI (stand-in) + Hero (stand-in).",
            render: () => (
              <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: appUI }}>
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
          {
            id: "schemas",
            label: "zod vs Valibot",
            note: "Pick a schema library: one component per library, same props.",
            render: () => (
              <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: schemaLibrariesUI }}>
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
          {
            id: "export",
            label: "exportA2UICatalog",
            note: "Export the catalog: the A2UI 1.0 catalog definition JSON, computed in the browser.",
            render: () => <ExportView />,
          },
        ]}
      />
    </DemoFrame>
  );
}
