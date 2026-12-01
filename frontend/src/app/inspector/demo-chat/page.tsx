"use client";

import { CopilotChat, CopilotKit, useFrontendTool } from "@copilotkit/react-core/v2";
import { useState } from "react";
import { z } from "zod";

import { DemoFrame } from "@/components/demo-frame";

/**
 * Inspector: the overlay is mounted by the provider itself in development on
 * localhost. This page mounts its own `<CopilotKit runtimeUrl="/api/copilotkit">`
 * (the root provider's Inspector is switched off here) so the page's one
 * provider-level switch can be flipped live:
 *
 * - default  — no prop, Inspector on (dev + localhost);
 * - disabled — the page's `enableInspector={false}` sample.
 *
 * HARNESS: one frontend tool so the Inspector's Frontend Tools pane appears
 * (the page says it only shows once a tool is registered), and a button that
 * runs the page's "bring it back" console snippet.
 */

function HarnessTool() {
  useFrontendTool({
    name: "set_banner_color",
    description: "Set the colour of the demo banner (any CSS colour).",
    parameters: z.object({ color: z.string() }),
    handler: async ({ color }) => {
      document.documentElement.style.setProperty("--inspector-demo-banner", color);
      return `banner set to ${color}`;
    },
  });
  return null;
}

export default function Page() {
  const [enabled, setEnabled] = useState(true);
  const [restored, setRestored] = useState(false);

  function restoreInspector() {
    // The page's snippet, verbatim:
    document.cookie = "cpk_inspector_dismissed_until=; Path=/; Max-Age=0";
    localStorage.removeItem("cpk:inspector:dismissed_until");
    setRestored(true);
  }

  return (
    <DemoFrame parentPath="/inspector" subtitle={enabled ? "Inspector enabled (default)" : "enableInspector={false}"}>
      <div className="flex h-full flex-col">
        <div
          className="flex shrink-0 flex-wrap items-center gap-2 border-b border-slate-200 p-2 text-xs dark:border-slate-800"
          style={{ background: "var(--inspector-demo-banner, transparent)" }}
        >
          <button
            type="button"
            data-testid="inspector-toggle"
            data-enabled={enabled ? "true" : "false"}
            onClick={() => setEnabled((v) => !v)}
            className="rounded-md border border-slate-300 px-2.5 py-1 font-medium dark:border-slate-600"
          >
            {enabled ? "Switch to enableInspector={false}" : "Switch back to the default"}
          </button>
          <button
            type="button"
            onClick={restoreInspector}
            className="rounded-md border border-slate-300 px-2.5 py-1 font-medium dark:border-slate-600"
          >
            Run the &ldquo;bring Inspector back&rdquo; snippet
          </button>
          {restored && <span className="text-slate-500">Cleared — reload the page.</span>}
          <span className="text-slate-500">
            {enabled
              ? "Look for the Inspector button in a corner of the viewport."
              : "The Inspector button should be gone."}
          </span>
        </div>
        <div className="min-h-0 flex-1">
          {enabled ? (
            <CopilotKit key="on" runtimeUrl="/api/copilotkit">
              <HarnessTool />
              <CopilotChat labels={{ welcomeMessageText: "Send a message, then open the Inspector: Agent, AG-UI Events, Frontend Tools." }} />
            </CopilotKit>
          ) : (
            <CopilotKit key="off" runtimeUrl="/api/copilotkit" enableInspector={false}>
              <HarnessTool />
              <CopilotChat labels={{ welcomeMessageText: "enableInspector={false}: the chat works, the overlay is not mounted." }} />
            </CopilotKit>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}
