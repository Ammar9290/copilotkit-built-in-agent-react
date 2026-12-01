import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

import { TanStackBreakCallout } from "../prebuilt-components/_notes";

const DIR = "frontend/src/app/voice/_demo/voice";

export default function Page() {
  return (
    <>
      <RouteHeader path="/voice" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Speech-to-text in the composer. A dedicated runtime at{" "}
          <code>/api/copilotkit-voice</code> is built with a <code>transcriptionService</code>{" "}
          (OpenAI Whisper via <code>@copilotkit/voice</code>), which makes its <code>/info</code>{" "}
          advertise <code>audioFileTranscriptionEnabled: true</code>; seeing that, CopilotChat adds
          a mic button that records, POSTs to <code>/transcribe</code>, and drops the transcript in
          the composer for you to send. The service is only created when{" "}
          <code>OPENAI_TRANSCRIPTION_API_KEY</code> is set. A sample-audio button bypasses the mic
          and the endpoint by writing a canned phrase into the textarea.
        </p>
        <div className="mt-4 space-y-3">
          <TryIt
            prompts={["Click “Try a sample audio” (top right)", "Then press Enter"]}
            expect="The composer fills with “What is the weather in Tokyo?” (no network call); sending it starts a normal run."
            fail="The composer stays empty — the button could not find [data-testid=copilot-chat-textarea]."
          />
          <TryIt
            prompts={["Click the mic, say “What is the weather in Tokyo?”, click the mic again"]}
            expect="The transcript appears in the composer. Requires OPENAI_TRANSCRIPTION_API_KEY and microphone permission."
            fail="No mic button: open /api/copilotkit-voice/info and check audioFileTranscriptionEnabled — false means the key is missing."
          />
        </div>
      </Panel>

      <TanStackBreakCallout />

      <Panel title="The demo, as embedded">
        <SourceCodeGroup
          files={[
            { file: `${DIR}/page.tsx` },
            { file: `${DIR}/voice-chat.tsx` },
            { file: `${DIR}/sample-audio-button.tsx` },
          ]}
        />
      </Panel>

      <Panel title="Runtime route and transcription service">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/api/copilotkit-voice/[[...slug]]/route.ts" },
            { file: "frontend/src/copilotkit/chat/transcription-service.ts" },
          ]}
        />
      </Panel>

      <Panel title="Agent factory (Code tab: src/lib/factory/tanstack-factory.ts)">
        <SourceCode file="frontend/src/copilotkit/chat/tanstack-factory.ts" />
      </Panel>

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · <strong><code>openai</code> version mismatch (type error, kept).</strong>{" "}
            <code>transcription-service.ts</code> imports <code>OpenAI</code> from{" "}
            <code>openai</code>. This repo does not depend on <code>openai</code> directly; the copy
            that resolves is 7.x (transitive), while <code>@copilotkit/voice</code> uses its own
            nested 5.23.2 — exactly the case the page&apos;s callout warns about. Adding{" "}
            <code>openai@^5.9.0</code> to <code>package.json</code> would align them.
          </li>
          <li>
            · The route drops the showcase&apos;s <code>withForwardedHeaders</code> wrapper; each
            verb calls <code>getHandler()(req)</code> directly. Imports are re-pointed from{" "}
            <code>@/lib/…</code> to <code>@/copilotkit/chat/…</code>.
          </li>
          <li>
            · The demo mounts its own provider with <code>enableInspector=&#123;false&#125;</code>{" "}
            and <code>useSingleEndpoint=&#123;false&#125;</code>.
          </li>
          <li>
            · New env vars: <code>OPENAI_TRANSCRIPTION_API_KEY</code> (required for the mic) and
            optional <code>OPENAI_TRANSCRIPTION_BASE_URL</code>.
          </li>
        </ul>
      </Callout>
    </>
  );
}
