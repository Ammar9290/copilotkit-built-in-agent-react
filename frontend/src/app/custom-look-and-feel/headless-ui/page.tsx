import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

import { TanStackBreakCallout } from "../../prebuilt-components/_notes";

const DIR = "frontend/src/app/custom-look-and-feel/headless-ui/_demo/headless-complete";

export default function Page() {
  return (
    <>
      <RouteHeader path="/custom-look-and-feel/headless-ui" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          A chat with no CopilotKit UI in it. The showcase&apos;s <code>headless-complete</code>{" "}
          demo reads messages and run state from <code>useAgent</code>, sends turns with{" "}
          <code>copilotkit.runAgent</code>, and rebuilds what{" "}
          <code>CopilotChatMessageView</code> does by hand in <code>MessageList</code>: tool calls
          go through <code>useRenderToolCall</code> with their matching tool message (indexed by{" "}
          <code>toolCallId</code>), activity messages (MCP Apps) through{" "}
          <code>useRenderActivityMessage</code>. Around it: per-tool renderers
          (<code>useRenderTool</code> for weather / stock / revenue chart, a wildcard{" "}
          <code>useDefaultRenderTool</code>), a <code>useComponent</code> frontend tool (
          <code>highlight_note</code>), suggestions, and base64 attachments.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "What's the weather in Tokyo?",
              "What's the price of AAPL right now?",
              "Highlight this note for me: 'ship the demo on Friday'.",
              "Show me a chart of revenue over the last six months.",
            ]}
            expect="Your own bubbles render (data-testid headless-message-user / headless-message-assistant), and each tool shows its card inside the assistant bubble: headless-weather-card, headless-stock-card, a coloured sticky note, headless-revenue-chart (Jan–Jun bars)."
            fail="Only text appears and no cards (renderers not wired), or every run errors (see the known break)."
          />
        </div>
      </Panel>

      <TanStackBreakCallout />

      <Panel title="Entry point and hooks" description="The Code tab's files first.">
        <SourceCodeGroup
          files={[
            { file: `${DIR}/page.tsx` },
            { file: `${DIR}/chat/chat.tsx` },
            { file: `${DIR}/chat/message-list.tsx` },
            { file: `${DIR}/chat/message-assistant.tsx` },
            { file: `${DIR}/hooks/use-tool-renderers.tsx` },
            { file: `${DIR}/hooks/use-frontend-components.ts` },
            { file: `${DIR}/hooks/use-headless-suggestions.ts` },
            { file: `${DIR}/attachments/use-attachments-config.ts` },
          ]}
        />
      </Panel>

      <Panel title="Tool cards">
        <SourceCodeGroup
          files={[
            { file: `${DIR}/tools/weather-card.tsx` },
            { file: `${DIR}/tools/stock-card.tsx` },
            { file: `${DIR}/tools/chart-card.tsx` },
            { file: `${DIR}/tools/highlight-note.tsx` },
          ]}
        />
      </Panel>

      <Panel
        title="Runtime"
        description="headless-complete on its own route, with the mcpApps block the showcase's /api/copilotkit-mcp-apps carries."
      >
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/api/copilotkit-headless-complete/[[...slug]]/route.ts" },
            { file: "frontend/src/copilotkit/chat/server-tools.ts" },
          ]}
        />
      </Panel>

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · <strong>Runtime URL changed.</strong> The doc&apos;s demo uses{" "}
            <code>runtimeUrl=&quot;/api/copilotkit-mcp-apps&quot;</code>, where the showcase serves
            both <code>mcp-apps</code> and <code>headless-complete</code>. That route belongs to the
            MCP Apps page here, so <code>page.tsx</code> points at{" "}
            <code>/api/copilotkit-headless-complete</code> (annotated inline) with the same{" "}
            <code>mcpApps</code> config (Excalidraw at <code>https://mcp.excalidraw.com</code>, or{" "}
            <code>MCP_SERVER_URL</code>).
          </li>
          <li>
            · <code>message-list.tsx</code> imports <code>ToolMessage</code> from{" "}
            <code>@copilotkit/shared</code>, which 1.89.0 does not export (type error, kept).
          </li>
          <li>
            · <code>message-assistant.tsx</code> is written against <code>react-markdown@^10</code>;
            this repo only has 8.0.7 transitively (with <code>remark-gfm@4</code>, which needs v9+),
            so its <code>components</code> map fails to typecheck and GFM may fail at runtime.
          </li>
          <li>
            · The shadcn <code>@/components/ui/*</code> pieces (avatar, badge, button, card,
            scroll-area, separator, textarea) and <code>@/lib/utils</code> are not published;
            labelled stand-ins live in <code>_demo/headless-complete/_components/</code> and the
            imports point there. The demo&apos;s shadcn colour classes (<code>bg-muted</code>,{" "}
            <code>bg-primary</code>, …) are not defined in this repo&apos;s Tailwind theme, so the
            bubbles render without those colours.
          </li>
          <li>
            · The minimal example quoted at the top of the page is the showcase&apos;s{" "}
            <code>headless-simple</code> demo (it even logs <code>[langgraph-python:headless-simple]</code>);
            the page embeds only <code>headless-complete</code>, so that is what runs here.
          </li>
        </ul>
      </Callout>

      <Panel title="Stand-in UI pieces">
        <SourceCode file={`${DIR}/_components/ui/button.tsx`} />
      </Panel>
    </>
  );
}
