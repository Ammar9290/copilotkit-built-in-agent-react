import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

const D = "frontend/src/app/multi-agent/subagents/demo-chat";
const F = "frontend/src/copilotkit/capabilities/lib/factory";

export default function Page() {
  return (
    <>
      <RouteHeader path="/multi-agent/subagents" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          A supervisor whose tools are themselves agents. Each of{" "}
          <code>research_agent</code>, <code>writing_agent</code> and{" "}
          <code>critique_agent</code> is a TanStack AI server tool that runs its
          own nested <code>chat()</code> with a narrow system prompt and hands back{" "}
          <code>{"{ role, text }"}</code> — the only thing the supervisor ever
          sees. On the built-in agent the tools do not write shared state; the
          factory&apos;s stream converter does, emitting a{" "}
          <code>STATE_DELTA</code> on <code>/delegations</code> after each
          delegation result. The page renders that slot as a live log, and{" "}
          <code>useRenderTool</code> draws each call inline in the chat.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Produce a short blog post about the benefits of cold exposure training. Research first, then write, then critique.",
              "Summarize the current state of reusable rockets in 1 polished paragraph, with research and critique.",
            ]}
            expect={
              <>
                The &quot;Supervisor running&quot; pill appears, inline sub-agent cards
                show in the chat, and the log fills with three{" "}
                <code>[data-testid=&quot;delegation-entry&quot;]</code> cards
                (Research → Writing → Critique); <code>delegation-count</code> reads{" "}
                <code>3 calls</code> and each indicator chip flips to{" "}
                <code>data-fired=&quot;true&quot;</code>. A short final supervisor
                message follows.
              </>
            }
            fail={
              <>
                A run error <code>chat() needs a threadId</code> — the published
                factory against the installed <code>@tanstack/ai</code> 1.0.1 (see
                below). Cards in the chat but an empty log means the{" "}
                <code>STATE_DELTA</code> never applied.
              </>
            }
          />
        </div>
      </Panel>

      <Callout tone="warn" title="Expected to fail here: the published factory targets @tanstack/ai 0.35">
        <p>
          The showcase pins <code>@tanstack/ai@0.35.0</code> and{" "}
          <code>@tanstack/ai-openai@0.15.6</code>; this repo has <strong>1.0.1</strong>{" "}
          of both. In 1.x <code>chat()</code> throws{" "}
          <code>chat() needs a threadId</code> when none is passed, and neither
          published <code>chat()</code> call (the supervisor in{" "}
          <code>tanstack-factory.ts</code>, the sub-agents in{" "}
          <code>subagent-tools.ts</code>) passes one. Kept as published. The same
          mismatch produces four type errors in these files (missing{" "}
          <code>threadId</code> ×2, <code>roll_d20</code>&apos;s defaulted{" "}
          <code>sides</code> typed <code>number | undefined</code>, and a{" "}
          <code>Set.has(string)</code> on a literal-typed set).
        </p>
      </Callout>

      <Panel
        title="Sub-agents as tools"
        description="subagent-tools.ts as the page publishes it, minus the showcase's header-forwarding fetch."
      >
        <SourceCode file={`${F}/subagent-tools.ts`} />
      </Panel>

      <Panel
        title="The supervisor"
        description="The showcase runtime's registration, its supervisor prompt, and the TanStack factory that emits /delegations."
      >
        <SourceCodeGroup
          files={[
            { file: "frontend/src/copilotkit/capabilities/subagents.ts", region: "subagents-agent" },
            { file: `${F}/demo-prompts.ts` },
            { file: `${F}/tanstack-factory.ts` },
            { file: `${F}/demo-stream.ts` },
            { file: "frontend/src/copilotkit/capabilities/lib/openai-text.ts" },
          ]}
          note={
            <>
              The factory also mounts the showcase&apos;s <code>stateTools</code> and{" "}
              <code>baseServerTools</code> (<code>state-tools.ts</code>,{" "}
              <code>server-tools.ts</code> in the same folder), copied unchanged —
              tools for other showcase demos that ride along on every agent this
              factory builds.
            </>
          }
        />
      </Panel>

      <Panel title="The demo" description="The showcase demo directory, copied unchanged.">
        <SourceCodeGroup
          files={[
            { file: `${D}/subagents-demo.tsx` },
            { file: `${D}/delegation-log.tsx` },
            { file: `${D}/subagent-activity-card.tsx` },
            { file: `${D}/supervisor-activity-banner.tsx` },
            { file: `${D}/active-subagent.ts` },
            { file: `${D}/demo-layout.tsx` },
            { file: `${D}/suggestions.ts` },
          ]}
        />
      </Panel>

      <Callout tone="info" title="Where this differs from the page">
        <ul className="space-y-1.5">
          <li>
            · <strong>Dropped:</strong> <code>forwardingFetch</code> from{" "}
            <code>../header-forwarding</code> in both factory files — showcase
            plumbing for its fixture server, which the page itself says to leave
            out. Commented with <code>[harness]</code>, not deleted. The
            showcase runtime&apos;s <code>withForwardedHeaders</code>,{" "}
            <code>withCvdiagBackend</code> and probe shim are not reproduced; the
            agent runs on the shared <code>/api/copilotkit</code>.
          </li>
          <li>
            · The page&apos;s callout about merging delegations by a stable{" "}
            <code>id</code> is about LangGraph reducers. Here the converter
            builds the list per run and uses each tool call id as the entry{" "}
            <code>id</code>, emitting the whole array with an <code>add</code>{" "}
            op — so a later run in the same thread <em>replaces</em> the log
            rather than doubling it.
          </li>
          <li>
            · The page prints the <code>subagentRoles</code> block twice (once
            alone, once inside the full file); there is one copy here.
          </li>
        </ul>
      </Callout>
    </>
  );
}
