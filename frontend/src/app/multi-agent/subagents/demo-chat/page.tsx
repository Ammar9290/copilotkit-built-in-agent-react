"use client";

import { DemoFrame } from "@/components/demo-frame";

import SubagentsDemo from "./subagents-demo";

/**
 * The showcase demo's page (`demos/subagents/page.tsx`, copied here as
 * `subagents-demo.tsx`) mounted unchanged inside the harness frame. It brings
 * its own `<CopilotKit agent="subagents">`, so the root provider's Inspector is
 * switched off on this path (`nestedProvider` in the nav).
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/multi-agent/subagents" subtitle="supervisor · research / writing / critique">
      <SubagentsDemo />
    </DemoFrame>
  );
}
