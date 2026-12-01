import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

const FILE = "frontend/src/app/prebuilt-components/chat-controls/_demo/snippets.tsx";

export default function Page() {
  return (
    <>
      <RouteHeader path="/prebuilt-components/chat-controls" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Two jobs the prebuilt chat leaves to you. Opening and closing it from your own UI —
          either by owning the state (<code>open</code> + <code>onOpenChange</code>) or by reaching
          into the chat configuration context (<code>setModalOpen</code> /{" "}
          <code>isModalOpen</code>) — and collecting thumbs-up/down ratings on assistant replies
          through <code>onThumbsUp</code> / <code>onThumbsDown</code> on the{" "}
          <code>assistantMessage</code> slot. The page has no showcase demo; the demo route mounts
          each sample in its own tab against the root provider&apos;s <code>default</code> agent.
        </p>
        <div className="mt-4 space-y-3">
          <TryIt
            prompts={["Tab “open / onOpenChange”: click “Ask the assistant”", "Then close the sidebar with its own × / launcher"]}
            expect="The sidebar opens only when the outside button is clicked, and closing it from inside works because setChatOpen receives the request."
            fail="The sidebar opens on load, or the outside button does nothing."
          />
          <TryIt
            prompts={["Tab “setModalOpen”: click “Ask the assistant”, then “Close chat”"]}
            expect="Both buttons render inside the CopilotChatConfigurationProvider and open/close the sidebar; the label flips between “Open chat” and “Close chat”. The boxed copy outside any provider stays empty."
            fail="The buttons render nothing (no modal-owning provider was found) or the sidebar ignores them."
          />
          <TryIt
            prompts={["Tab “Thumbs feedback”: ask “Tell me a joke”, then click the thumbs-up under the reply"]}
            expect={'The assistant toolbar shows “Good response” / “Bad response” buttons; each click adds a line `feedback {"messageId":"…","value":"up"}` (data-testid feedback-event) to the analytics.track log on the right.'}
            fail="No thumb buttons on assistant messages, or the log stays empty."
          />
        </div>
      </Panel>

      <Panel title="The page's samples" description="Each sample as published, collected in one module.">
        <SourceCode file={FILE} />
      </Panel>

      <Panel title="Harness shell" description="Tabs, the provider wrapper the callout asks for, and the analytics log.">
        <SourceCode file="frontend/src/app/prebuilt-components/chat-controls/demo-chat/page.tsx" />
      </Panel>

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · The feedback sample calls <code>analytics.track(…)</code> without defining{" "}
            <code>analytics</code>. A labelled stand-in in <code>snippets.tsx</code> logs each call
            and feeds the on-screen list.
          </li>
          <li>
            · The <code>setModalOpen</code> sample only renders inside a provider that owns modal
            state. The page says the prebuilt sidebar creates that state <em>inside</em> the chat
            only, so the demo follows its callout and wraps the buttons and the sidebar in one{" "}
            <code>&lt;CopilotChatConfigurationProvider isModalDefaultOpen=&#123;false&#125;&gt;</code>.
            Whether the inner sidebar adopts that outer state is what the tab tests.
          </li>
          <li>
            · The toggle one-liner is a bare JSX fragment on the page; it is wrapped in a tiny
            component so it has a <code>config</code> to read.
          </li>
          <li>
            · Without Automatic Learning capture (Intelligence, not configured here) the thumbs only
            render because handlers are passed — the case this demo covers.
          </li>
        </ul>
      </Callout>
    </>
  );
}
