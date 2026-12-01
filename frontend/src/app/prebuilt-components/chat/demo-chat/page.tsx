"use client";

import { DemoFrame } from "@/components/demo-frame";

import AgenticChatDemo from "../../_demo/agentic-chat/page";

/**
 * Harness wrapper only: the showcase demo below mounts its own `<CopilotKit>`
 * and is rendered unchanged. The `h-screen` override keeps the demo's
 * full-viewport layout inside the space under the demo bar.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/prebuilt-components/chat" subtitle="showcase demo agentic-chat · agent agentic_chat">
      <div className="h-full [&_.h-screen]:h-full">
        <AgenticChatDemo />
      </div>
    </DemoFrame>
  );
}
