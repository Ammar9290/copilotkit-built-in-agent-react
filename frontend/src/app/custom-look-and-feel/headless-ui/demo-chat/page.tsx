"use client";

import { DemoFrame } from "@/components/demo-frame";

import HeadlessCompleteDemo from "../_demo/headless-complete/page";

/**
 * Harness wrapper only: the showcase demo below mounts its own `<CopilotKit>`
 * and is rendered unchanged. The `h-screen` override keeps the demo's
 * full-viewport layout inside the space under the demo bar.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/custom-look-and-feel/headless-ui" subtitle="showcase demo headless-complete">
      <div className="h-full [&_.h-screen]:h-full">
        <HeadlessCompleteDemo />
      </div>
    </DemoFrame>
  );
}
