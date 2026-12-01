import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

import { SharedRuntimeAgents, TanStackBreakCallout } from "../_notes";

export default function Page() {
  return (
    <>
      <RouteHeader path="/prebuilt-components/sidebar" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <code>&lt;CopilotSidebar&gt;</code> rendered as a sibling of the page content. It starts
          open (<code>defaultOpen=&#123;true&#125;</code>), talks to the{" "}
          <code>prebuilt-sidebar</code> agent, and — at 768px and wider — pushes the page body
          aside with a margin instead of covering it. A second sibling,{" "}
          <code>&lt;Suggestions /&gt;</code>, renders nothing and only registers three suggestion
          pills.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["Say hi (suggestion pill)", "Give me a fun fact.", "Close the sidebar with its launcher, then reopen it"]}
            expect="On load the sidebar is already open on the right with the pills Say hi / Fun fact / Is 17 prime?; the “Sidebar demo” content stays visible beside it and recentres when the sidebar closes."
            fail="The sidebar starts closed, overlaps the content, or a send produces a run error (see the known break)."
          />
        </div>
      </Panel>

      <TanStackBreakCallout />

      <Panel title="The demo, as embedded on the page" description="The showcase's prebuilt-sidebar demo, copied unchanged.">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/prebuilt-components/sidebar/_demo/prebuilt-sidebar/page.tsx" },
            { file: "frontend/src/app/prebuilt-components/sidebar/_demo/prebuilt-sidebar/main-content.tsx" },
            { file: "frontend/src/app/prebuilt-components/sidebar/_demo/prebuilt-sidebar/suggestions-mount.tsx" },
            { file: "frontend/src/app/prebuilt-components/sidebar/_demo/prebuilt-sidebar/suggestions.ts" },
          ]}
        />
      </Panel>

      <Panel title="The agent factory (Code tab: src/lib/factory/tanstack-factory.ts)" description="The showcase's generic agent: server tools, AG-UI state tools and sub-agent tools on a TanStack chat() loop.">
        <SourceCode file="frontend/src/copilotkit/chat/tanstack-factory.ts" />
      </Panel>

      <SharedRuntimeAgents />

      <Callout tone="info" title="Doc notes">
        <ul className="space-y-1.5">
          <li>
            · Sidebar-specific props named on the page: <code>defaultOpen</code>,{" "}
            <code>open</code>/<code>onOpenChange</code> (see Open, close, and feedback),{" "}
            <code>agentId</code>, <code>labels</code>, and the <code>header</code> and{" "}
            <code>toggleButton</code> slots.
          </li>
          <li>
            · <code>MainContent</code> uses shadcn token classes (<code>bg-primary/10</code>,{" "}
            <code>text-muted-foreground</code>, …) that this repo&apos;s Tailwind theme does not
            define, so the page copy renders without those colours.
          </li>
        </ul>
      </Callout>
    </>
  );
}
