"use client";

import { DemoFrame } from "@/components/demo-frame";

import SharedStateReadWriteDemo from "../_demos/shared-state-read-write/page";

/**
 * The Shared State page's demo (shared-state-read-write), unchanged from the
 * showcase source its samples quote. It mounts its own
 * `<CopilotKit agent="shared-state-read-write">`, so this wrapper only adds
 * the frame.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/shared-state" subtitle="useAgent · agent.setState · shared-state-read-write">
      <SharedStateReadWriteDemo />
    </DemoFrame>
  );
}
