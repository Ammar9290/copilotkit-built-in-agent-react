"use client";

import { DemoFrame } from "@/components/demo-frame";

import AuthDemoPage from "./auth-demo";

/**
 * The Authentication page's embedded demo (showcase `demos/auth`), unchanged
 * apart from import paths: `auth-demo.tsx` is the showcase's page.tsx, and the
 * shadcn Button/Card it imports are stand-ins under `_ui/`.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/auth" subtitle="/api/copilotkit-auth · onRequest bearer gate">
      <div className="h-full overflow-y-auto">
        <AuthDemoPage />
      </div>
    </DemoFrame>
  );
}
