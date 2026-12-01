"use client";

import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import { usePathname } from "next/navigation";

import { rootInspectorEnabled } from "@/lib/inspector";

/**
 * The Quickstart's `app/providers.tsx`.
 *
 * One harness addition: `enableInspector` is switched off on demo routes whose
 * doc code mounts its own provider (`nestedProvider: true` in the nav), so only
 * one Inspector is on the page.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <CopilotKitProvider
      runtimeUrl="/api/copilotkit"
      enableInspector={rootInspectorEnabled(pathname)}
    >
      {children}
    </CopilotKitProvider>
  );
}
