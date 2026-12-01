import { RouteHeader } from "@/components/route-header";
import { SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

const DIR = "frontend/src/app/custom-look-and-feel/markdown";

export default function Page() {
  return (
    <>
      <RouteHeader path="/custom-look-and-feel/markdown" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The <code>markdownRenderer</code> sub-slot of the assistant message, which wraps
          Streamdown by default. An object is forwarded to Streamdown as props (so a{" "}
          <code>components</code> map swaps the element for one tag), a string is merged onto the
          markdown container as classes, and a component replaces the renderer outright and
          receives the raw <code>content</code>. The demo mounts each sample in a tab; all three
          share the root provider&apos;s <code>default</code> agent and thread, so switching tabs
          re-renders the same reply three ways.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Reply with a ## heading, a paragraph with a link to https://docs.copilotkit.ai, and a fenced code block.",
              "Then switch between the three tabs",
            ]}
            expect="Tab 1: the h2 is uppercase with an orange left bar and the link is orange, bold, dotted-underlined with a ↗ — and has target=_blank (props spread). Tab 2: normal markdown in smaller text with taller line-height. Tab 3: the raw markdown source (## …, ``` fences) in a <pre>."
            fail="All three tabs look identical, or tab 1's link loses target/rel (props not spread)."
          />
        </div>
      </Panel>

      <Panel title="The page's samples, and the harness shell">
        <SourceCodeGroup
          files={[
            { file: `${DIR}/_demo/snippets.tsx` },
            { file: `${DIR}/_demo/markdown-demo.css` },
            { file: `${DIR}/demo-chat/page.tsx` },
          ]}
        />
      </Panel>

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · The page has no interactive demo and no showcase source; everything here is its
            inline samples.
          </li>
          <li>
            · <code>my-link</code> / <code>my-heading</code> have no published CSS; the harness adds
            a small stylesheet so the swap is visible.
          </li>
          <li>
            · In the tag-override sample, <code>node</code> is destructured and deliberately unused
            (the page explains why); expect an unused-variable lint warning, not an error.
          </li>
          <li>
            · The &ldquo;custom tags are not supported&rdquo; section is a negative result (a type
            error and a sanitizer strip), not something to mount. Ask the agent to reply with{" "}
            <code>Hi &lt;reference-chip id=&quot;42&quot;&gt;Doc 42&lt;/reference-chip&gt;.</code>{" "}
            verbatim: per the page it should render as plain &ldquo;Hi Doc 42.&rdquo;.
          </li>
        </ul>
      </Callout>
    </>
  );
}
