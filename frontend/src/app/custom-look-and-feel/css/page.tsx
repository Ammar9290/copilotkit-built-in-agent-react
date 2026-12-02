import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

import { SharedRuntimeAgents, TanStackBreakCallout } from "../../prebuilt-components/_notes";

const V2_TOKENS = `[data-copilotkit] {
  --primary: oklch(0.55 0.22 264); /* accent / action color */
  --primary-foreground: oklch(0.99 0 0); /* text on primary */
  --background: oklch(1 0 0); /* surface background */
  --foreground: oklch(0.145 0 0); /* primary text */
  --muted: oklch(0.97 0 0); /* subtle backgrounds */
  --border: oklch(0.922 0 0); /* dividers, outlines */
  --radius: 0.625rem; /* global corner radius */
}

/* Dark mode is keyed off a \`.dark\` ancestor */
.dark [data-copilotkit] {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --border: oklch(0.269 0 0);
}`;

// ADDED: v2 primary-color snippet the CSS page published 2026-12-02 (CSS Variables section).
const V2_PRIMARY = `.my-chat [data-copilotkit] {
  --primary: #222222;
}`;

const LABELS = `<CopilotChat
  labels={{
    welcomeMessageText: "Hello! How can I help you today?",
    modalHeaderTitle: "My Copilot",
    chatInputPlaceholder: "Ask me anything!",
  }}
/>`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/custom-look-and-feel/css" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Re-skinning the v2 chat with nothing but CSS. The showcase demo imports a sibling{" "}
          <code>theme.css</code> and wraps <code>&lt;CopilotChat&gt;</code> in a{" "}
          <code>.chat-css-demo-scope</code> div; every rule in the file is scoped under it. The
          file re-points the shadcn tokens on <code>[data-copilotkit]</code> (warm paper palette,
          square corners) and restyles individual pieces through the stable{" "}
          <code>.copilotKit*</code> class hooks — e.g. user bubbles become mono
          &ldquo;transmissions&rdquo; with a <code>→</code> prefix. The chat also has attachments
          on.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["Hello there", "Give me a markdown list of three fruits"]}
            expect="Even before sending, the chat is visibly not the default theme: paper background, ember accent, no rounded corners. Your message renders in a monospace box with a “→” marker and an ember left border."
            fail="The chat looks like the stock CopilotKit theme — theme.css was not loaded or the scope class is missing."
          />
        </div>
      </Panel>

      <TanStackBreakCallout />

      <Panel title="The demo page, as embedded" description="The showcase's chat-customization-css page, unchanged.">
        <SourceCode file="frontend/src/app/custom-look-and-feel/css/_demo/chat-customization-css/page.tsx" />
      </Panel>

      <Panel title="theme.css, as embedded" description="All 694 lines; the page quotes the token block and the user-message block from it.">
        <SourceCode file="frontend/src/app/custom-look-and-feel/css/_demo/chat-customization-css/theme.css" />
      </Panel>

      <Panel title="Other samples on the page" description="Shown for reference — the demo already covers tokens and class overrides.">
        <div className="space-y-4">
          <CodeBlock code={V2_PRIMARY} filename="globals.css — v2 primary color, as published" language="css" />
          <CodeBlock code={V2_TOKENS} filename="globals.css — v2 tokens, as published" language="css" />
          <CodeBlock code={LABELS} filename="labels — as published" language="tsx" />
        </div>
      </Panel>

      <SharedRuntimeAgents />

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · The page mixes v1 and v2: <code>--copilot-kit-*</code> variables,{" "}
            <code>CopilotKitCSSProperties</code> and the <code>icons</code> prop are v1-only
            (<code>@copilotkit/react-ui</code>, not installed here), and the page itself says v2
            has no <code>icons</code> prop. Those samples are not run.
          </li>
          <li>
            · <code>.copilotKitMarkdown</code> and <code>.copilotKitCodeBlock</code> are marked v1
            only in the class table.
          </li>
          <li>
            · The demo&apos;s outer wrapper uses <code>dark:bg-background</code>, a shadcn token
            class this repo&apos;s Tailwind theme does not define.
          </li>
        </ul>
      </Callout>
    </>
  );
}
