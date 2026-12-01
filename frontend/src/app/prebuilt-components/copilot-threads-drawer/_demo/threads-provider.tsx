"use client";

import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import type { ReactNode } from "react";

/**
 * Harness glue. The Threads pages publish `runtimeUrl="/api/copilotkit"`
 * because in their app the one runtime has Intelligence. Here Intelligence is
 * scoped to its own runtime (`app/api/copilotkit-threads`), so every Threads
 * sample points there instead. Used by the Threads Drawer and Headless Threads
 * demos; both routes are `nestedProvider: true`, so this provider owns the
 * page's Inspector.
 */
export const THREADS_RUNTIME_URL = "/api/copilotkit-threads";

export function ThreadsProvider({ children }: { children: ReactNode }) {
  return (
    <CopilotKitProvider runtimeUrl={THREADS_RUNTIME_URL}>{children}</CopilotKitProvider>
  );
}
