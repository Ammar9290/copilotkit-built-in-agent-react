"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

import { GENUI_RUNTIME_URL } from "../../_shared/runtime-url";
import { appUI } from "./app-ui";

/**
 * Adopt from A2UI › Before and after: the "After" provider line, as published
 * apart from `runtimeUrl`, with the converted flights catalog. The runtime is
 * the Try it runtime, which — as "Runtime, after" says — needs no A2UI option.
 */
export default function DemoPage() {
  return (
    <DemoFrame parentPath="/generative-ui/components/from-a2ui" subtitle="After: generativeUI={{ ui: appUI }}">
      <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: appUI }}>
        <CopilotChat />
      </CopilotKitProvider>
    </DemoFrame>
  );
}
