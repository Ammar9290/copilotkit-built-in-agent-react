"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import { useState, type ReactNode } from "react";

import { DemoFrame } from "@/components/demo-frame";

import { GENUI_RUNTIME_URL, VariantDemo } from "../../_shared/variant-demo";
import { theme } from "./theme";
import "./theming.css";

/**
 * Harness — NOT from the docs: a light/dark switch that toggles the `dark`
 * class on a wrapper. The doc's `colorSchemeScript` goes in the app's
 * `<head>`, which is the shared root layout here; the standard components
 * follow any ancestor with `dark`, so a wrapper shows the same behavior.
 */
function DarkSwitch({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  return (
    <div className={`flex h-full flex-col ${dark ? "dark" : ""}`}>
      <label className="flex shrink-0 items-center gap-2 border-b border-slate-200 px-3 py-1 text-xs dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
        <input type="checkbox" data-testid="dark-toggle" checked={dark} onChange={(e) => setDark(e.target.checked)} />
        <code>dark</code> class on an ancestor
      </label>
      <div className="min-h-0 flex-1 dark:bg-slate-950">{children}</div>
    </div>
  );
}

export default function DemoPage() {
  return (
    <DemoFrame parentPath="/generative-ui/components/theming" subtitle="theme variables · dark · mapStyle · CSS">
      <VariantDemo
        variants={[
          {
            id: "brand",
            label: "theme option",
            note: "Accent #d97706, Inter, radius-md 10px — the provider as published.",
            render: () => (
              // Theming (React tab), verbatim apart from runtimeUrl.
              <CopilotKitProvider
                runtimeUrl={GENUI_RUNTIME_URL}
                generativeUI={{
                  ui: standardUI,
                  theme: {
                    "--a2ui-color-accent": "#d97706",
                    "--a2ui-font-family": "Inter, sans-serif",
                    "--a2ui-radius-md": "10px",
                  },
                }}
              >
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
          {
            id: "typed",
            label: "GenerativeUITheme file",
            note: "theme.ts: only the accent, typed with GenerativeUITheme.",
            render: () => (
              <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: standardUI, theme }}>
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
          {
            id: "dark",
            label: "Dark mode + per-mode colors",
            note: "Colors for each mode: accent everywhere, panel/surface replaced only in dark. Toggle the checkbox.",
            render: () => (
              <DarkSwitch>
                <CopilotKitProvider
                  runtimeUrl={GENUI_RUNTIME_URL}
                  generativeUI={{
                    ui: standardUI,
                    //#region per-mode
                    theme: {
                      "--a2ui-color-accent": "#d97706",
                      dark: {
                        "--a2ui-color-panel": "#1f2937",
                        "--a2ui-color-surface": "#111827",
                      },
                    },
                    //#endregion
                  }}
                >
                  <CopilotChat />
                </CopilotKitProvider>
              </DarkSwitch>
            ),
          },
          {
            id: "map",
            label: "mapStyle",
            note: "The map: a MapLibre style per mode. The published URLs are placeholders (tiles.example.com) and will not load.",
            render: () => (
              <DarkSwitch>
                <CopilotKitProvider
                  runtimeUrl={GENUI_RUNTIME_URL}
                  generativeUI={{
                    ui: standardUI,
                    //#region map-style
                    theme: {
                      mapStyle: "https://tiles.example.com/light.json",
                      dark: { mapStyle: "https://tiles.example.com/dark.json" },
                    },
                    //#endregion
                  }}
                >
                  <CopilotChat />
                </CopilotKitProvider>
              </DarkSwitch>
            ),
          },
          {
            id: "css",
            label: "CSS variables",
            note: "No theme option: the accent comes from theming.css on .a2ui-surface.",
            render: () => (
              <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: standardUI }}>
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
        ]}
      />
    </DemoFrame>
  );
}
