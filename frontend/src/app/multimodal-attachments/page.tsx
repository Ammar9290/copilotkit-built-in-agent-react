import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

export default function Page() {
  return (
    <>
      <RouteHeader path="/multimodal-attachments" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          File attachments in <code>&lt;CopilotChat&gt;</code> via the <code>attachments</code>{" "}
          prop: a paperclip button plus drag-and-drop, previews in the composer, and the file sent
          as an AG-UI <code>InputContent</code> part next to the text. The demo route mounts the
          page&apos;s samples in tabs: the one-line enable, an <code>accept</code> +{" "}
          <code>maxSize</code> filter, a hand-written base64 <code>onUpload</code>, and the error
          path (<code>onUploadFailed</code> on an images-only, 5&nbsp;MB chat, plus{" "}
          <code>onError</code>). All four target <code>agentId=&quot;my-agent&quot;</code>, a
          plain BuiltInAgent on <code>openai:gpt-6-luna</code>.
        </p>
        <div className="mt-4 space-y-3">
          <TryIt
            prompts={["Quick start tab: attach a PNG/JPG and ask “What is in this image?”"]}
            expect="A thumbnail appears in the composer; after sending, the user message shows the image and the reply describes it."
            fail="No attachment button, or the reply says it cannot see an image."
          />
          <TryIt
            prompts={["“onUploadFailed + onError” tab: attach a PDF (not an image)"]}
            expect="The file is rejected and a red toast reads “toast.error · …” with the invalid-type message (data-testid upload-failed-toast)."
            fail="The PDF is accepted, or nothing visible happens."
          />
        </div>
      </Panel>

      <Panel title="The page's samples, and the harness shell">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/multimodal-attachments/_demo/snippets.tsx" },
            { file: "frontend/src/app/multimodal-attachments/demo-chat/page.tsx" },
          ]}
        />
      </Panel>

      <Panel title="Agent" description="my-agent, registered on the shared runtime.">
        <SourceCode file="frontend/src/copilotkit/groups/chat.ts" />
      </Panel>

      <Callout tone="warn" title="Doc-vs-implementation notes">
        <ul className="space-y-1.5">
          <li>
            · The page embeds <strong>no interactive demo</strong> (the showcase has a{" "}
            <code>multimodal</code> demo with its own runtime and a PDF-flattening factory that
            needs <code>unpdf</code>, but this page does not reference it), so only the inline
            samples are implemented.
          </li>
          <li>
            · The samples name <code>agentId=&quot;my-agent&quot;</code> and never define it; the
            harness registers <code>my-agent</code> as a classic <code>BuiltInAgent</code>. The
            Configuration / base64 / error samples omit <code>agentId</code>; it is added so they
            reach the same agent.
          </li>
          <li>
            · <code>toast</code> is undefined on the page; a labelled stand-in renders the
            messages. The separate <code>onError</code> sample is merged onto the{" "}
            <code>onUploadFailed</code> chat.
          </li>
          <li>
            · <strong>Type error, kept:</strong> in the <code>onError</code> sample,{" "}
            <code>event.code</code> / <code>event.error</code> do not typecheck — in 1.89.0{" "}
            <code>CopilotChat</code>&apos;s <code>onError</code> is a union with the DOM{" "}
            <code>SyntheticEvent</code> handler (it also accepts div props), so the handler
            parameter has to be narrowed.
          </li>
          <li>
            · The hosted-URL and <code>metadata</code> samples call <code>/api/upload</code>,{" "}
            <code>uploadToStorage</code> and <code>currentUser</code>, none of which the page
            provides; they are not mounted.
          </li>
        </ul>
      </Callout>
    </>
  );
}
