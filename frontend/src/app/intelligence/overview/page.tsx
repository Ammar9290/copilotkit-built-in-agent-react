import Link from "next/link";

import { IntelligenceStatus } from "@/components/intelligence-status";
import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, KeyValue, Panel } from "@/components/ui";

const PREMIUM = "requires premium — not testable locally";

export default function Page() {
  return (
    <>
      <RouteHeader path="/intelligence/overview" />

      <Callout tone="premium" title="CopilotKit Intelligence is a paid platform">
        Everything listed below needs a CopilotKit Intelligence project
        (cloud-hosted or self-hosted). This route is a reference plus a live
        readout of whether this harness&apos;s Threads runtime is actually
        connected. Without <code>CPK_INTELLIGENCE_API_KEY</code>, every
        feature here is {PREMIUM}.
      </Callout>

      <Panel
        title="Is Intelligence on? (live)"
        description="Probes GET /api/copilotkit-threads/info server-side. Key presence is reported, never the value."
      >
        <IntelligenceStatus />
      </Panel>

      <Panel title="What it adds — and what this harness can test">
        <KeyValue
          rows={[
            [
              "AG-UI Streams (threads)",
              <>
                Server-side thread storage, replay and realtime sync. Exercised
                by <Link className="underline" href="/prebuilt-components/copilot-threads-drawer">Threads Drawer</Link>{" "}
                and <Link className="underline" href="/headless-threads">Headless Threads</Link>{" "}
                when a key is set; in-memory fallback otherwise.
              </>,
            ],
            ["User Memories", PREMIUM],
            ["Automatic Learning / Skill delivery", PREMIUM],
            ["Channels (Slack, Teams)", PREMIUM],
            ["Product Analytics", PREMIUM],
            ["Server-side runs", PREMIUM],
            ["Trajectories (early access)", PREMIUM],
            [
              "Thread import (LangGraph, ADK, Strands, Mastra)",
              "Not applicable — the built-in agent has no external thread store.",
            ],
          ]}
        />
      </Panel>

      <Panel title="Where it runs">
        <KeyValue
          rows={[
            ["Cloud-hosted", "CopilotKit runs it; project + key from the web app. Sets CPK_INTELLIGENCE_API_KEY."],
            ["Self-hosted", "Helm chart (Kubernetes) or ECS bundle; licensed with COPILOTKIT_LICENSE_TOKEN."],
            ["Local evaluation (preview)", "Docker on macOS via the CLI — not set up in this repo."],
          ]}
        />
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          Both hosting paths expose the same app APIs. Your frontend, agent and
          model stay as they are; Intelligence attaches at the runtime via the{" "}
          <code>intelligence</code> option.
        </p>
      </Panel>

      <Panel
        title="How this repo connects (config)"
        description="The one runtime with Intelligence. Set CPK_INTELLIGENCE_API_KEY in frontend/.env.local and restart; the readout above flips to mode &quot;intelligence&quot;."
      >
        <SourceCode file="frontend/src/copilotkit/basics-more/threads-runtime.ts" region="intelligence-runtime" />
      </Panel>

      <Callout tone="info" title="Page shape">
        The overview page is mostly marketing components (feature cards, CTA
        cards) with links into the Intelligence sub-tree; it publishes no code.
        The TypeScript runtime works without Intelligence; the page notes the
        Python/Go/Ruby/.NET runtimes require it.
      </Callout>
    </>
  );
}
