"use client";

import { DemoFrame } from "@/components/demo-frame";

import Demo from "@/a2ui/dynamic-schema/page";

/**
 * Chrome-free surface for the doc page's embedded demo. `Demo` is the
 * showcase demo's own page.tsx (the page's Code tab), unchanged. It mounts its
 * own `<CopilotKit>` provider; the wrapper only maps its `h-screen` onto the
 * frame's height.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/a2ui/dynamic-schema" subtitle="declarative-gen-ui · /api/copilotkit-declarative-gen-ui">
      <div className="h-full min-h-0 [&_.h-screen]:h-full">
        <Demo />
      </div>
    </DemoFrame>
  );
}
