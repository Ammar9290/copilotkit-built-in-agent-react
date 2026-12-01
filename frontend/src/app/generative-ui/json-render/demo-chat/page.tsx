"use client";

import { DemoFrame } from "@/components/demo-frame";

import Demo from "../_demo/declarative-json-render/page";

/**
 * Chrome-free surface for the doc page's embedded demo. `Demo` is the
 * showcase demo's own page.tsx (the page's Code tab), unchanged. It mounts its
 * own `<CopilotKit>` provider; the wrapper only maps its `h-screen` onto the
 * frame's height.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/json-render" subtitle="declarative-json-render · /api/copilotkit-declarative-json-render">
      <div className="h-full min-h-0 [&_.h-screen]:h-full">
        <Demo />
      </div>
    </DemoFrame>
  );
}
