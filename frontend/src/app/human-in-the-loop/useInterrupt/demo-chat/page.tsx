"use client";

import { DemoFrame } from "@/components/demo-frame";

import GenUiInterruptDemo from "../../_demos/gen-ui-interrupt/page";

/**
 * The page's interactive demo (gen-ui-interrupt), unchanged from its Code tab. It mounts
 * its own `<CopilotKit agent="gen-ui-interrupt">`, so this wrapper only adds the frame.
 * The demo sizes itself with `h-screen`; the arbitrary variant below makes
 * that mean "the frame" instead of the viewport.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/human-in-the-loop/useInterrupt" subtitle="useInterrupt · renderInChat">
      <div className="h-full [&_.h-screen]:h-full">
        <GenUiInterruptDemo />
      </div>
    </DemoFrame>
  );
}
