import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DOC_RESTORE = `document.cookie = "cpk_inspector_dismissed_until=; Path=/; Max-Age=0";
localStorage.removeItem("cpk:inspector:dismissed_until");`;

const DOC_DISABLE = `<CopilotKit
  runtimeUrl="/api/copilotkit"
  enableInspector={false}
>
  {children}
</CopilotKit>`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/inspector" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The Inspector is a development-only overlay that the provider mounts
          on localhost. There is nothing to install; the page&apos;s code is a
          switch to turn it off and a console snippet to undo a permanent
          hide. The demo gives it traffic (a chat on the Quickstart agent plus
          one frontend tool), lets you flip <code>enableInspector</code>, and
          runs the restore snippet for you.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Set the banner color to lightblue.",
              "(open the Inspector) Agent → AG-UI Events → Frontend Tools",
              "(click Switch to enableInspector={false})",
            ]}
            expect={
              <>
                The banner turns light blue (a <code>set_banner_color</code>{" "}
                tool call). In the Inspector: Agent lists <code>default</code>,
                AG-UI Events shows the run&apos;s events, Frontend Tools lists{" "}
                <code>set_banner_color</code>, and Rich Threads is locked with a
                setup prompt (no Intelligence). After the switch the Inspector
                button disappears and the chat still works.
              </>
            }
            fail="No Inspector button on localhost (check the host is localhost/127.0.0.1, not a LAN IP, and that it was not hidden — use the restore button and reload), or the button survives enableInspector={false}."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCode file="frontend/src/app/inspector/demo-chat/page.tsx" />
      </Panel>

      <Panel title="The page's code, as published">
        <div className="space-y-4">
          <CodeBlock code={DOC_DISABLE} filename="Disable Inspector in a React development build" language="tsx" />
          <CodeBlock code={DOC_RESTORE} filename="Restore after 'Always hide Inspector' (browser console)" language="js" />
        </div>
      </Panel>

      <Callout tone="premium" title="Requires premium — not testable locally">
        Rich Threads (saved Threads, Try from here, View in your app),
        Automatic Learning, and the Home pane&apos;s project/plan/usage
        metadata need a CopilotKit Intelligence project. Without one the
        Threads pane shows its locked setup view and example threads — that
        locked view is the expected result here.
      </Callout>

      <Callout tone="info" title="How this harness handles Inspectors">
        The root provider normally supplies the Inspector on every route; on
        demo routes whose doc code mounts its own provider (including this
        one) the root Inspector is switched off so only one overlay appears.
        See <code>src/lib/inspector.ts</code>.
      </Callout>

      <Callout tone="warn" title="Doc notes">
        <ul className="space-y-1">
          <li>
            · The Generative UI pane appears only with a provider-level{" "}
            <code>generativeUI</code> config, which this demo does not set; see
            the Generative UI routes.
          </li>
          <li>
            · The page links Runtime Debug Mode (
            <code>/troubleshooting/debug-mode</code>), which is outside this
            section&apos;s routes.
          </li>
        </ul>
      </Callout>
    </>
  );
}
