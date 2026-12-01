"use client";

import { DemoFrame } from "@/components/demo-frame";

import PrebuiltPopupDemo from "../_demo/prebuilt-popup/page";

/**
 * Harness wrapper only: the showcase demo below mounts its own `<CopilotKit>`
 * and is rendered unchanged. The `h-screen` override keeps the demo's
 * full-viewport layout inside the space under the demo bar.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/prebuilt-components/popup" subtitle="showcase demo prebuilt-popup">
      <div className="h-full [&_.h-screen]:h-full">
        <PrebuiltPopupDemo />
      </div>
    </DemoFrame>
  );
}
