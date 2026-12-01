"use client";

import { DemoFrame } from "@/components/demo-frame";

import VoiceDemoPage from "../_demo/voice/page";

/**
 * Harness wrapper only: the showcase demo below mounts its own `<CopilotKit>`
 * and is rendered unchanged. The `h-screen` override keeps the demo's
 * full-viewport layout inside the space under the demo bar.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/voice" subtitle="showcase demo voice · /api/copilotkit-voice">
      <div className="h-full [&_.h-screen]:h-full">
        <VoiceDemoPage />
      </div>
    </DemoFrame>
  );
}
