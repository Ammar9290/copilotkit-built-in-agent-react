import { IntelligenceStatus } from "@/components/intelligence-status";
import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DOC_AGENT_ID = `<CopilotThreadsDrawer agentId="research_agent" />`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/prebuilt-components/copilot-threads-drawer" />

      <Callout tone="premium" title="Requires CopilotKit Intelligence — not fully testable locally without it">
        Threads are stored server-side by Intelligence. Set{" "}
        <code>CPK_INTELLIGENCE_API_KEY</code> (cloud-hosted) or{" "}
        <code>COPILOTKIT_LICENSE_TOKEN</code> (self-hosted) and restart. Without
        either, <code>/api/copilotkit-threads</code> runs in SSE mode, reports no{" "}
        <code>licenseStatus</code>, and the drawer renders its locked view with
        an Upgrade link and issues no thread requests. Chat still works.
      </Callout>

      <Panel title="Runtime connection (live)">
        <IntelligenceStatus />
      </Panel>

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          A prebuilt thread switcher. The drawer and the chat share one{" "}
          <code>CopilotChatConfigurationProvider</code>, which holds the active
          thread, so picking a row loads that thread&apos;s history and
          &ldquo;New Conversation&rdquo; resets to the welcome screen without any
          thread-id state in your code. The demo has one tab per published
          sample: chat host, sidebar host, your own new-conversation button,
          app-controlled <code>threadId</code>, and the configuration props +
          header slot.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Tell me a fun fact about octopuses",
              "(click New Conversation) What is the capital of Peru?",
              "(click the first thread row)",
            ]}
            expect={
              <>
                With Intelligence: after the first run a row appears in the{" "}
                <code>copilotkit-threads-drawer</code> element (
                <code>[data-testid=&quot;copilot-threads-drawer&quot;]</code>),
                named from the first message. New Conversation shows the welcome
                screen; clicking the first row replays the octopus exchange. Tab
                3&apos;s button and tab 4&apos;s button do the same. Tab 5 shows
                &ldquo;Your recent chats&rdquo;, ★-prefixed rows and a Load more
                control after 3 threads.
              </>
            }
            fail="The drawer stays on its locked Upgrade view (no entitlement — expected without a key), or rows appear but selecting one leaves the chat unchanged (configuration not shared)."
          />
        </div>
      </Panel>

      <Panel title="The demo page">
        <SourceCode file="frontend/src/app/prebuilt-components/copilot-threads-drawer/demo-chat/page.tsx" />
      </Panel>

      <Panel
        title="The samples, as published"
        description="Each whole-file sample keeps its own provider; the only edit is runtimeUrl → /api/copilotkit-threads (marked)."
      >
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/prebuilt-components/copilot-threads-drawer/_demo/main-sample.tsx" },
            { file: "frontend/src/app/prebuilt-components/copilot-threads-drawer/_demo/sidebar-host.tsx" },
            { file: "frontend/src/app/prebuilt-components/copilot-threads-drawer/_demo/new-conversation.tsx" },
            { file: "frontend/src/app/prebuilt-components/copilot-threads-drawer/_demo/controlled-chat.tsx" },
            { file: "frontend/src/app/prebuilt-components/copilot-threads-drawer/_demo/hide-new-thread.ts" },
            { file: "frontend/src/app/prebuilt-components/copilot-threads-drawer/_demo/configured-drawer.tsx" },
          ]}
        />
      </Panel>

      <Panel title="Choosing another agent's threads — as published (not run)">
        <CodeBlock code={DOC_AGENT_ID} language="tsx" />
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          The Threads runtime registers only <code>default</code>, so this would
          list nothing. The resolution order (prop → chat configuration →
          provider <code>agentId</code> → <code>&quot;default&quot;</code>) is
          what every tab relies on.
        </p>
      </Panel>

      <Panel title="The Threads runtime">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/copilotkit/basics-more/threads-runtime.ts" },
            { file: "frontend/src/app/api/copilotkit-threads/[[...slug]]/route.ts" },
            { file: "frontend/src/app/prebuilt-components/copilot-threads-drawer/_demo/threads-provider.tsx" },
          ]}
        />
      </Panel>

      <Callout tone="warn" title="Doc issues and harness edits">
        <ul className="space-y-1.5">
          <li>
            · <strong>Slot sample does not compile.</strong>{" "}
            <code>{"<CopilotThreadsDrawer><span slot=\"header\">…</span></CopilotThreadsDrawer>"}</code>{" "}
            is a TS2322 in 1.89.0: <code>CopilotThreadsDrawerProps</code> has no{" "}
            <code>children</code>, and the wrapper renders only{" "}
            <code>renderRow</code> output into the element, so the header slot
            content is not projected. Kept as published in tab 5.
          </li>
          <li>
            · <code>runtimeUrl</code>: published as <code>/api/copilotkit</code>;
            here Intelligence lives on <code>/api/copilotkit-threads</code> so
            the shared runtime stays SSE.
          </li>
          <li>
            · Layout: the samples use <code>height: 100dvh</code> and a bare
            flex row around <code>&lt;CopilotChat&gt;</code>. Inside the demo
            frame that overflows, so a toggleable harness stylesheet caps the
            wrapper at 100% and gives the chat <code>flex: 1</code>. Doc code is
            untouched; untick the toggle to see it raw.
          </li>
          <li>
            · The page says the label sets an accessible name only (&ldquo;The
            header shows no title&rdquo;); the 1.89.0 prop docs say it is also
            the default header text. Check tab 5.
          </li>
          <li>
            · <code>YourMainContent</code> (sidebar sample) is a labelled
            stand-in — used but not defined on the page.
          </li>
        </ul>
      </Callout>
    </>
  );
}
