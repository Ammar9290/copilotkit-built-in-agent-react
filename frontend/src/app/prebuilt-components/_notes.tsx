import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

/**
 * Server-rendered pieces shared by every Chat-section route whose agent comes
 * from the showcase's TanStack factories. Kept in one place so the version
 * break is described once.
 */
export function TanStackBreakCallout() {
  return (
    <Callout tone="warn" title="Known break: the Code tab's agent factory vs. the installed @tanstack/ai">
      <p>
        The agent behind this demo is the showcase factory the doc page&apos;s Code tab embeds
        (ported to <code>frontend/src/copilotkit/chat/</code>). It was written for{" "}
        <code>@tanstack/ai@0.35.0</code> / <code>@tanstack/ai-openai@0.15.6</code>; this repo
        has <code>1.0.1</code> of both. In 1.0.1 <code>chat()</code> requires a{" "}
        <code>threadId</code>, which none of the published <code>chat()</code> calls pass, so
        every run fails with <em>&ldquo;chat() needs a threadId&rdquo;</em> (it is also a type
        error). The code is kept as published. Installing the showcase&apos;s pins would make it
        run.
      </p>
    </Callout>
  );
}

export function SharedRuntimeAgents({ region }: { region?: string }) {
  return (
    <Panel
      title="Agents on the shared runtime"
      description="The showcase's /api/copilotkit registers one agent per demo id. This section's ids live in groups/chat.ts and are merged into /api/copilotkit."
    >
      <SourceCodeGroup
        files={[
          { file: "frontend/src/copilotkit/groups/chat.ts", region },
          { file: "frontend/src/app/api/copilotkit/[[...slug]]/route.ts" },
        ]}
        note={
          <>
            Dropped from the showcase route: aimock header forwarding, the CVDIAG wrapper, the
            404→400 probe shim and <code>mode: &quot;single-route&quot;</code> (the provider&apos;s
            transport is <code>auto</code>, so the harness&apos;s multi-route handler serves it).
          </>
        }
      />
    </Panel>
  );
}

/** Notes for /prebuilt-components and /prebuilt-components/chat (identical doc pages). */
export function PrebuiltChatNotes({ path }: { path: string }) {
  return (
    <>
      <RouteHeader path={path} />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <code>&lt;CopilotChat&gt;</code> as a plain inline element: no launcher, no docking — it
          fills whatever box it is given. The showcase demo mounts its own{" "}
          <code>&lt;CopilotKit agent=&quot;agentic_chat&quot;&gt;</code>, points the chat at the
          same id, and seeds three suggestion pills through{" "}
          <code>useConfigureSuggestions</code> (wrapped in the demo hook{" "}
          <code>useAgenticChatSuggestions</code>). The agent is a prompt-only TanStack agent with
          the system prompt &ldquo;You are a helpful, concise assistant.&rdquo;
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["Tell me a joke (suggestion pill)", "Is 17 prime? (suggestion pill)", "Write a short sonnet about AI."]}
            expect="The three pills (Write a sonnet / Tell me a joke / Is 17 prime?) show under the input from the start; clicking one sends it and a reply streams into the full-height chat."
            fail={
              <>
                A run error banner / no reply — with the installed <code>@tanstack/ai</code> this is
                the expected <em>chat() needs a threadId</em> failure described below.
              </>
            }
          />
        </div>
      </Panel>

      <TanStackBreakCallout />

      <Panel title="The demo, as embedded on the page" description="The showcase's agentic-chat demo, copied unchanged.">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/prebuilt-components/_demo/agentic-chat/page.tsx" },
            { file: "frontend/src/app/prebuilt-components/_demo/agentic-chat/suggestions.ts" },
          ]}
        />
      </Panel>

      <Panel title="The agent factory (Code tab: src/lib/factory/agentic-chat-factory.ts)">
        <SourceCode file="frontend/src/copilotkit/chat/agentic-chat-factory.ts" />
      </Panel>

      <SharedRuntimeAgents />

      <Callout tone="info" title="Doc notes">
        <ul className="space-y-1.5">
          <li>
            · The setup snippet imports <code>CopilotKit</code> (not <code>CopilotKitProvider</code>)
            from <code>@copilotkit/react-core/v2</code>; the v1 <code>@copilotkit/react-ui</code>{" "}
            chat is called out as deprecated.
          </li>
          <li>
            · The props table lists <code>agentId</code>, <code>labels</code> and the five root
            slots (<code>messageView</code>, <code>input</code>, <code>scrollView</code>,{" "}
            <code>suggestionView</code>, <code>welcomeScreen</code>). Those are exercised on the
            Slots route.
          </li>
          <li>
            · <code>/prebuilt-components</code> and <code>/prebuilt-components/chat</code> serve
            byte-identical markdown (both titled &ldquo;CopilotChat&rdquo;). Both routes exist here
            and run the same demo files.
          </li>
        </ul>
      </Callout>
    </>
  );
}

