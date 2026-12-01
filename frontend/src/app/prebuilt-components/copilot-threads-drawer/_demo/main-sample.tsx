"use client";

// Verbatim from the Threads Drawer page, "Set up the Threads Drawer"
// (published as app/page.tsx). One harness edit, marked below.
import {
  CopilotKitProvider,
  CopilotChatConfigurationProvider,
  CopilotChat,
  CopilotThreadsDrawer,
} from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

export default function Page() {
  return (
    // Harness edit: published as runtimeUrl="/api/copilotkit" — Intelligence
    // lives on its own runtime here.
    <CopilotKitProvider runtimeUrl="/api/copilotkit-threads">
      <CopilotChatConfigurationProvider>
        <div style={{ display: "flex", height: "100dvh" }}>
          <CopilotThreadsDrawer />
          <CopilotChat />
        </div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  );
}
