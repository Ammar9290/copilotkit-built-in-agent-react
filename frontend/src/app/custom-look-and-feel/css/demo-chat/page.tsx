"use client";

import { DemoFrame } from "@/components/demo-frame";

import ChatCustomizationCssDemo from "../_demo/chat-customization-css/page";

/**
 * Harness wrapper only: the showcase demo below mounts its own `<CopilotKit>`
 * and is rendered unchanged. The `h-screen` override keeps the demo's
 * full-viewport layout inside the space under the demo bar.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/custom-look-and-feel/css" subtitle="showcase demo chat-customization-css · scoped theme.css">
      <div className="h-full [&_.h-screen]:h-full">
        <ChatCustomizationCssDemo />
      </div>
    </DemoFrame>
  );
}
