"use client";

import { DemoFrame } from "@/components/demo-frame";

import PrebuiltSidebarDemo from "../_demo/prebuilt-sidebar/page";

/**
 * Harness wrapper only: the showcase demo below mounts its own `<CopilotKit>`
 * and is rendered unchanged. The `h-screen` override keeps the demo's
 * full-viewport layout inside the space under the demo bar.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/prebuilt-components/sidebar" subtitle="showcase demo prebuilt-sidebar">
      <div className="h-full [&_.h-screen]:h-full">
        <PrebuiltSidebarDemo />
      </div>
    </DemoFrame>
  );
}
