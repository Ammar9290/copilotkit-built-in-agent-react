"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";
import { GenerativeUISurface, MarkdownSurfaces } from "@copilotkit/react-core/v2/generative-ui";

import { DemoFrame } from "@/components/demo-frame";

import { PageWithChat, VariantDemo } from "../../_shared/variant-demo";
import { NoContextProviders, Providers } from "./providers";

/** The page's example reply (the four-backtick markdown block), verbatim. */
const EXAMPLE_REPLY = `Here is an estimate you can play with:

\`\`\`a2ui
{"version":"1.0","createSurface":{"surfaceId":"plan-estimator","dataModel":{"seats":10,"price":"$290 / month"},"components":[{"id":"root","component":"Card","children":["seats","price"]}]}}
{"version":"1.0","updateComponents":{"surfaceId":"plan-estimator","components":[{"id":"seats","component":"Slider","label":"Seats","min":1,"max":50,"value":{"@path":"/seats"}},{"id":"price","component":"Text","text":{"@path":"/price"}}]}}
\`\`\`

Move the slider to change the seat count.`;

/** Harness: the page target that a ```a2ui target=featured block renders into. */
function FeaturedArea() {
  return (
    <section>
      <h2 className="mb-2 text-sm font-semibold">
        Page target <code>featured</code>
      </h2>
      <GenerativeUISurface
        id="featured"
        fallback={<p className="text-xs text-slate-500">(empty until a block targets it)</p>}
      />
    </section>
  );
}

export default function DemoPage() {
  return (
    <DemoFrame parentPath="/generative-ui/components/markdown-mode" subtitle="transport: markdown · a2ui fences">
      <VariantDemo
        variants={[
          {
            id: "markdown",
            label: "transport: markdown",
            note: "The agent gets the schema + writing guide as context and writes ```a2ui blocks; a page target is mounted too.",
            render: () => (
              <Providers>
                <PageWithChat page={<FeaturedArea />} chat={<CopilotChat />} />
              </Providers>
            ),
          },
          {
            id: "no-context",
            label: "sendContext: false",
            note: "No context entries: a backend is expected to build its own prompt from forwardedProps.copilotkit.ui. The built-in agent does not, so expect no UI.",
            render: () => (
              <NoContextProviders>
                <CopilotChat />
              </NoContextProviders>
            ),
          },
          {
            id: "offline",
            label: "Example reply (offline)",
            note: "Harness: the page's example reply drawn by MarkdownSurfaces, with no model.",
            render: () => (
              <Providers>
                <div className="h-full overflow-y-auto p-4" data-testid="markdown-offline">
                  <MarkdownSurfaces content={EXAMPLE_REPLY} messageId="harness-markdown-example" />
                </div>
              </Providers>
            ),
          },
        ]}
      />
    </DemoFrame>
  );
}
