"use client";

import { DemoFrame } from "@/components/demo-frame";

import ReadonlyStateAgentContextDemo from "../../_demos/readonly-state-agent-context/page";

/**
 * The page's interactive demo (readonly-state-agent-context), unchanged from
 * its Code tab. It mounts its own `<CopilotKit>` and a `CopilotPopup`, so this
 * wrapper only adds the frame.
 */
export default function Page() {
  return (
    <DemoFrame
      parentPath="/shared-state/agent-readonly"
      subtitle="useAgentContext · readonly-state-agent-context"
    >
      <ReadonlyStateAgentContextDemo />
    </DemoFrame>
  );
}
