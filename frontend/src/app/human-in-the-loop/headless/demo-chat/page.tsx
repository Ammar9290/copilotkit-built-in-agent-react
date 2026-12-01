"use client";

import { DemoFrame } from "@/components/demo-frame";

import InterruptHeadlessDemo from "../../_demos/interrupt-headless/page";

/**
 * The page's interactive demo (interrupt-headless), unchanged from its Code tab. It mounts
 * its own `<CopilotKit agent="interrupt-headless">`, so this wrapper only adds the frame.
 * The demo sizes itself with `h-screen`; the arbitrary variant below makes
 * that mean "the frame" instead of the viewport.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/human-in-the-loop/headless" subtitle="agent.subscribe · on_interrupt · runAgent resume">
      <div className="h-full [&_.h-screen]:h-full">
        <InterruptHeadlessDemo />
      </div>
    </DemoFrame>
  );
}
