"use client";

import { DemoFrame } from "@/components/demo-frame";

import ChatSlotsDemo from "../_demo/chat-slots/page";

/**
 * Harness wrapper only: the showcase demo below mounts its own `<CopilotKit>`
 * and is rendered unchanged. The `h-screen` override keeps the demo's
 * full-viewport layout inside the space under the demo bar.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/custom-look-and-feel/slots" subtitle="showcase demo chat-slots · every slot outlined">
      <div className="h-full [&_.h-screen]:h-full">
        <ChatSlotsDemo />
      </div>
    </DemoFrame>
  );
}
