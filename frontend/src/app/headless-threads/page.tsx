import { IntelligenceStatus } from "@/components/intelligence-status";
import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

export default function Page() {
  return (
    <>
      <RouteHeader path="/headless-threads" />

      <Callout tone="premium" title="Persistence requires CopilotKit Intelligence">
        With <code>CPK_INTELLIGENCE_API_KEY</code> set, threads persist across
        restarts and sync between tabs over WebSocket. Without it the Threads
        runtime falls back to SSE + <code>InMemoryAgentRunner</code>: the list
        works for this dev server&apos;s lifetime only, with no realtime
        cross-tab sync. Requires premium for the full behaviour — not testable
        locally without a project.
      </Callout>

      <Panel title="Runtime connection (live)">
        <IntelligenceStatus />
      </Panel>

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Your own thread UI. <code>useThreads</code> returns the list plus
          rename / archive / delete and cursor pagination; the selected id goes
          to <code>&lt;CopilotChat threadId&gt;</code>, which clears, fetches
          and replays that thread. A strip above the chat runs the page&apos;s
          thread-pinned <code>useAgent</code> (agentId + runtimeAgentId +
          threadId) for the selected thread. The &ldquo;As published&rdquo; tab
          is the page&apos;s two files unaltered.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Give me three names for a pet goldfish",
              "(click New conversation) Write a haiku about rain",
              "(click Rename on a row, then Archive, then tick includeArchived)",
            ]}
            expect={
              <>
                After each run a <code>[data-testid=&quot;thread-row&quot;]</code>{" "}
                appears (newest first). Clicking a row replays it and shows{" "}
                <code>[data-testid=&quot;thread-agent-strip&quot;]</code> with
                that <code>threadId</code>. Rename changes the row text to
                &ldquo;Renamed&rdquo;; Archive removes it until{" "}
                <code>includeArchived</code> is ticked, where it shows
                &ldquo;(archived)&rdquo;. With Intelligence, a second tab shows
                new rows without reloading.
              </>
            }
            fail="A red error line in the sidebar (runtime lacks thread endpoints / 403), or rows that never appear after a run."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/headless-threads/demo-chat/page.tsx" },
            { file: "frontend/src/app/headless-threads/_demo/extended.tsx" },
            { file: "frontend/src/app/headless-threads/_demo/thread-agent.tsx" },
          ]}
        />
      </Panel>

      <Panel title="ThreadSidebar.tsx + App.tsx, as published">
        <SourceCode file="frontend/src/app/headless-threads/_demo/published.tsx" />
      </Panel>

      <Panel
        title="server.ts — the runtime with Intelligence"
        description="The page's sample is the intelligence-runtime region; the SSE fallback above it is harness glue."
      >
        <SourceCodeGroup
          files={[
            { file: "frontend/src/copilotkit/basics-more/threads-runtime.ts" },
            { file: "frontend/src/app/api/copilotkit-threads/[[...slug]]/route.ts" },
          ]}
        />
      </Panel>

      <Callout tone="warn" title="Doc issues and harness edits">
        <ul className="space-y-1.5">
          <li>
            · <code>verifyAppSession(request)</code> is called but never
            defined. Stand-in: <code>x-user-id</code>/<code>x-user-name</code>{" "}
            headers, else <code>NEXT_PUBLIC_DEMO_USER_ID</code> (default{" "}
            <code>harness-local</code>).
          </li>
          <li>
            · The page lists <code>@copilotkit/react-core</code> v1.56+; this
            repo runs 1.89.0.
          </li>
          <li>
            · <code>ThreadSidebar</code> destructures <code>deleteThread</code>{" "}
            but never uses it (lint warning in the published file). The extended
            view wires it.
          </li>
          <li>
            · The page has no &ldquo;new conversation&rdquo; step for a
            prop-controlled chat. The extended view clears{" "}
            <code>threadId</code> and remounts the chat (a <code>key</code>{" "}
            bump) so it mints a fresh id — harness wiring.
          </li>
          <li>
            · In SSE mode (no key) the runtime needs <code>identifyUser</code>{" "}
            too: since the 1.8x thread-ownership change, listing threads
            without an identity is refused with 403. The fallback passes the
            same stand-in identity.
          </li>
          <li>
            · Published <code>runtimeUrl</code> is <code>/api/copilotkit</code>
            ; here it is <code>/api/copilotkit-threads</code> via the harness{" "}
            <code>ThreadsProvider</code> (the page prints no provider).
          </li>
        </ul>
      </Callout>
    </>
  );
}
