"use client";

// Markdown mode › Turn it on (React tab), `app/providers.tsx`. The page
// publishes a bare JSX expression that uses `children`; it is wrapped in a
// `Providers` component here so it has one. Harness glue: `runtimeUrl`.
import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

import { GENUI_RUNTIME_URL } from "../../_shared/runtime-url";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: standardUI, transport: "markdown" }}>
      {children}
    </CopilotKitProvider>
  );
}

// Markdown mode › Build your own prompt (React tab), verbatim apart from runtimeUrl.
export function NoContextProviders({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKitProvider
      runtimeUrl={GENUI_RUNTIME_URL}
      generativeUI={{ ui: standardUI, transport: "markdown", sendContext: false }}
    >
      {children}
    </CopilotKitProvider>
  );
}
