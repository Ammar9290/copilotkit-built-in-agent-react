import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

import { AlsoTry, DroppedPlumbing, TanStackBreak } from "../_genui-main/notes";

const D = "frontend/src/app/generative-ui/open-generative-ui/_demo";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/open-generative-ui" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <code>openGenerativeUI: &#123; agents &#125;</code> on the runtime gives the listed
          agents a <code>generateSandboxedUi</code> frontend tool. The middleware turns the
          streamed call into activity events, and the built-in renderer mounts them in a
          sandboxed iframe: CSS first, then HTML as it streams, then JS expressions one by
          one. The minimal demo swaps in a visualisation-tuned <code>designSkill</code>. The
          advanced demo registers host <code>sandboxFunctions</code> (
          <code>evaluateExpression</code>, <code>notifyHost</code>), which the generated UI
          calls through <code>Websandbox.connection.remote.*</code>.
        </p>
        <div className="mt-4 space-y-3">
          <TryIt
            prompts={[
              "build me a simple greeting card",
              "Quicksort visualization",
              "Calculator (calls evaluateExpression)   ← advanced demo",
            ]}
            expect="Placeholder text, then an iframe preview that fills in progressively (styles, then markup, then scripted behaviour). In the advanced demo, using the generated calculator logs '[open-gen-ui/advanced] evaluateExpression … = …' in the browser console and shows the result inside the iframe."
            fail="A text-only reply means generateSandboxedUi didn't reach the model (the factory must forward input.tools). An error banner on send is the @tanstack/ai version break."
          />
          <AlsoTry
            links={[
              { href: "/generative-ui/open-generative-ui/demo-chat", label: "open-gen-ui (minimal)" },
              { href: "/generative-ui/open-generative-ui/demo-chat/advanced", label: "open-gen-ui-advanced (sandbox functions)" },
            ]}
          />
        </div>
      </Panel>

      <TanStackBreak />

      <Panel title="Runtime and agent (from the Code tab)">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/api/copilotkit-ogui/route.ts" },
            { file: "frontend/src/copilotkit/genui-main/factory/ogui-factory.ts" },
          ]}
        />
      </Panel>

      <Panel title="Minimal demo (open-gen-ui)">
        <SourceCodeGroup
          files={[
            { file: `${D}/open-gen-ui/page.tsx` },
            { file: `${D}/open-gen-ui/chat.tsx` },
            { file: `${D}/open-gen-ui/design-skill.ts` },
            { file: `${D}/open-gen-ui/suggestions.ts` },
          ]}
        />
      </Panel>

      <Panel title="Advanced demo (open-gen-ui-advanced)">
        <SourceCodeGroup
          files={[
            { file: `${D}/open-gen-ui-advanced/page.tsx` },
            { file: `${D}/open-gen-ui-advanced/sandbox-functions.ts` },
            { file: `${D}/open-gen-ui-advanced/suggestions.ts` },
          ]}
        />
      </Panel>

      <DroppedPlumbing />

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · <strong>The inline page.tsx block is broken.</strong> On the page, the
            &ldquo;Pass the array to openGenerativeUI.sandboxFunctions&rdquo; code block for{" "}
            <code>open-gen-ui-advanced/page.tsx</code> stops mid-JSX, right after{" "}
            <code>&lt;/CopilotKit&gt;</code>. The whole of <code>sandbox-functions.ts</code> is
            pasted after it, and the <code>Chat</code> function is missing. It doesn&apos;t
            parse as a file. The Code-tab file (used here) is complete.
          </li>
          <li>
            · The prose&apos;s example prompt &ldquo;build me a simple greeting card&rdquo; is
            not among the demo&apos;s suggestion pills, which are visualisation prompts tuned
            by the design skill.
          </li>
        </ul>
      </Callout>

      <Panel title="Harness wrappers">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/generative-ui/open-generative-ui/demo-chat/page.tsx" },
            { file: "frontend/src/app/generative-ui/open-generative-ui/demo-chat/advanced/page.tsx" },
          ]}
        />
      </Panel>
    </>
  );
}
