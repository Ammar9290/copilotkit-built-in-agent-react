"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

import { DemoFrame } from "@/components/demo-frame";

import { GENUI_RUNTIME_URL, VariantDemo } from "../../_shared/variant-demo";

/** Harness glue: the Transports runtime snippet (`generativeUI: true`) is served here. */
const TRANSPORTS_RUNTIME_URL = "/api/copilotkit-genui-transports";

/**
 * Transports. Each variant is one provider line from the page, as published
 * apart from `runtimeUrl`.
 */
export default function DemoPage() {
  return (
    <DemoFrame parentPath="/generative-ui/components/transports" subtitle="tool · markdown · agentIds · runtime generativeUI">
      <VariantDemo
        variants={[
          {
            id: "tool",
            label: "Tool (default)",
            note: "The agent calls render_ui; the runtime validates each operation while it streams.",
            render: () => (
              <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: standardUI }}>
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
          {
            id: "markdown",
            label: "Markdown",
            note: "No render_ui tool: the agent writes ```a2ui blocks in its reply and the chat renders them.",
            render: () => (
              <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: standardUI, transport: "markdown" }}>
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
          {
            id: "agent-ids",
            label: 'agentIds: ["shop"]',
            note: "Only agent 'shop' gets generative UI. This chat talks to 'default', so it gets no catalog, guide or render_ui.",
            render: () => (
              <CopilotKitProvider
                runtimeUrl={GENUI_RUNTIME_URL}
                generativeUI={{ ui: standardUI, agentIds: ["shop"] }}
              >
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
          {
            id: "runtime-true",
            label: "Runtime generativeUI: true",
            note: "Same tool-transport provider, against a runtime that adds render_ui to every run.",
            render: () => (
              <CopilotKitProvider runtimeUrl={TRANSPORTS_RUNTIME_URL} generativeUI={{ ui: standardUI }}>
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
        ]}
      />
    </DemoFrame>
  );
}
