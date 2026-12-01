"use client";

import { DemoFrame } from "@/components/demo-frame";

import Demo from "../../_demo/open-gen-ui-advanced/page";

/**
 * Chrome-free surface for the doc page's embedded demo. `Demo` is the
 * showcase demo's own page.tsx (the page's Code tab), unchanged. It mounts its
 * own `<CopilotKit>` provider; the wrapper only maps its `h-screen` onto the
 * frame's height.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/open-generative-ui" subtitle="open-gen-ui-advanced · sandbox functions">
      <div className="h-full min-h-0 [&_.h-screen]:h-full">
        <Demo />
      </div>
    </DemoFrame>
  );
}
