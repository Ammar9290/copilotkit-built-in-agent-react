"use client";

/**
 * "Configuring the drawer" and "Customization", exercised together.
 *
 * Repo-authored composition: the page lists the props in a table and prints
 * the `slot="header"` sample, but publishes no file using them. The slot
 * sample below is copied as published — it does NOT typecheck in 1.89.0
 * (`CopilotThreadsDrawerProps` has no `children`) and the wrapper does not
 * forward children to the custom element, so the header text is expected to be
 * missing. Reported on the route.
 */
import {
  CopilotChat,
  CopilotChatConfigurationProvider,
  CopilotThreadsDrawer,
} from "@copilotkit/react-core/v2";

export function ConfiguredDrawer() {
  return (
    <CopilotChatConfigurationProvider>
      <div style={{ display: "flex", height: "100dvh" }}>
        {/* Doc sample, verbatim: slot projection via children. */}
        <CopilotThreadsDrawer
          label="Harness threads"
          recentLabel="Your recent chats"
          limit={3}
          renderRow={(thread) => (
            <span data-testid={`custom-row-${thread.id}`}>
              ★ {thread.name ?? "Untitled"}
            </span>
          )}
        >
          <span slot="header">My conversations</span>
        </CopilotThreadsDrawer>
        <CopilotChat />
      </div>
    </CopilotChatConfigurationProvider>
  );
}
