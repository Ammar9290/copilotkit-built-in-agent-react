"use client";

import { DemoFrame } from "@/components/demo-frame";

import HitlInChatDemo from "../_demos/hitl-in-chat/page";

/**
 * The page's interactive demo (hitl-in-chat), unchanged from its Code tab. It mounts
 * its own `<CopilotKit agent="hitl-in-chat">`, so this wrapper only adds the frame.
 * The demo sizes itself with `h-screen`; the arbitrary variant below makes
 * that mean "the frame" instead of the viewport.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/human-in-the-loop" subtitle="useHumanInTheLoop · book_call">
      <div className="h-full [&_.h-screen]:h-full">
        <HitlInChatDemo />
      </div>
    </DemoFrame>
  );
}
