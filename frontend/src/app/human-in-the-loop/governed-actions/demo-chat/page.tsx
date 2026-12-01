"use client";

import { DemoFrame } from "@/components/demo-frame";

import GovernedActionsDemo from "../_doc/governed-action";

export default function Page() {
  return (
    <DemoFrame
      parentPath="/human-in-the-loop/governed-actions"
      subtitle="useHumanInTheLoop · approve_governed_action (+ useInterrupt, dormant)"
    >
      <GovernedActionsDemo />
    </DemoFrame>
  );
}
