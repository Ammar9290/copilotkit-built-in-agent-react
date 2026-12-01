"use client";

import { DemoFrame } from "@/components/demo-frame";

import Demo from "../../_demo/tool-rendering-default-catchall/page";

/**
 * Chrome-free surface for the doc page's embedded demo. `Demo` is the
 * showcase demo's own page.tsx (the page's Code tab), unchanged. It mounts its
 * own `<CopilotKit>` provider; the wrapper only maps its `h-screen` onto the
 * frame's height.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/tool-rendering" subtitle="tool-rendering-default-catchall · useDefaultRenderTool()">
      <div className="h-full min-h-0 [&_.h-screen]:h-full">
        <Demo />
      </div>
    </DemoFrame>
  );
}
