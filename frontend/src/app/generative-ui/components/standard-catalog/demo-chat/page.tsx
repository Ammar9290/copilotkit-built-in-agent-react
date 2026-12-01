"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

import { DemoFrame } from "@/components/demo-frame";

import { GENUI_RUNTIME_URL, VariantDemo } from "../../_shared/variant-demo";
import { StandardCatalogGallery } from "../_gallery/gallery";
import { extendUI, omitUI, overrideUI } from "./catalogs";

/**
 * Standard catalog. "Use it as it is" is the provider line as published
 * (harness glue: runtimeUrl); the other variants mount the same line with the
 * page's extend / omit / override catalogs. "Gallery" is the harness's
 * offline render of every sub-page preview sample.
 */
export default function DemoPage() {
  return (
    <DemoFrame parentPath="/generative-ui/components/standard-catalog" subtitle="standardUI · extends · omit · overrides">
      <VariantDemo
        variants={[
          {
            id: "as-is",
            label: "standardUI",
            note: "Use it as it is: all standard components.",
            render: () => (
              <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: standardUI }}>
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
          {
            id: "extend",
            label: "+ ProductCard",
            note: "Add your own components: standardUI plus a ProductCard (stand-in component and schema).",
            render: () => (
              <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: extendUI }}>
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
          {
            id: "omit",
            label: "omit Map/Video/HtmlView",
            note: "Drop components: the agent no longer sees Map, Video or HtmlView.",
            render: () => (
              <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: omitUI }}>
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
          {
            id: "override",
            label: "override Card",
            note: "Replace a component: Card renders as MyCard (rounded-2xl, p-6, shadow).",
            render: () => (
              <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: overrideUI }}>
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
          {
            id: "gallery",
            label: "Gallery (offline)",
            note: "Every preview sample of the 59 component sub-pages, rendered by standardUI with no model.",
            render: () => (
              <div className="h-full overflow-y-auto p-4">
                <StandardCatalogGallery runtimeUrl={GENUI_RUNTIME_URL} />
              </div>
            ),
          },
        ]}
      />
    </DemoFrame>
  );
}
