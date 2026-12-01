import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

import { ADAPTER_SAMPLES } from "./reference-samples";

export default function Page() {
  const sections = [...new Set(ADAPTER_SAMPLES.map((s) => s.section))];

  return (
    <>
      <RouteHeader path="/runtime-server-adapter" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The TypeScript runtime is a plain Fetch handler, so any server that
          speaks <code>Request</code>/<code>Response</code> can mount it, with
          thin adapters for Node, Express and Hono. This app is a Next.js App
          Router app, so that adapter runs live: the page&apos;s multi-route
          and single-route handlers and its lifecycle-hooks sample, each on its
          own path, driven by a provider that only sets{" "}
          <code>runtimeUrl</code>. Every other framework&apos;s sample is
          below as reference.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={["(each mode) Hello", "(probe panel) Send"]}
            expect={
              <>
                Multi-route, single-route and hooks-with-header all chat (the
                provider auto-detects each transport). The multi-route{" "}
                <code>/info</code> probe and single-route envelope probe return
                200; the hooks probe returns 200 with an{" "}
                <code>x-request-id</code> response header. &ldquo;Hooks · no
                header&rdquo; shows <code>[data-testid=&quot;adapter-error&quot;]</code>{" "}
                and its probe returns 401.
              </>
            }
            fail="Single-route fails to connect (auto-detection did not find the envelope endpoint), or the hooks route answers without x-request-id (onResponse not applied)."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCode file="frontend/src/app/runtime-server-adapter/demo-chat/page.tsx" />
      </Panel>

      <Panel title="Next.js App Router handlers, as mounted" description="The page's two Next.js samples and its Lifecycle Hooks sample. Only basePath differs from the published files.">
        <div className="space-y-4">
          <SourceCode file="frontend/src/app/api/copilotkit-adapter-multi/[...path]/route.ts" />
          <SourceCode file="frontend/src/app/api/copilotkit-adapter-single/[[...slug]]/route.ts" />
          <SourceCode file="frontend/src/app/api/copilotkit-adapter-hooks/[[...slug]]/route.ts" />
        </div>
      </Panel>

      <Callout tone="warn" title="Doc inconsistencies noticed">
        <ul className="space-y-1">
          <li>
            · Next.js multi-route is titled{" "}
            <code>app/api/copilotkit/[...path]/route.ts</code> (required
            catch-all), while the Quickstart and Copilot Runtime pages use the
            optional <code>[[...slug]]</code>. Both serve the subroutes; only
            the optional form also matches the bare base path.
          </li>
          <li>
            · Next.js single-route is titled{" "}
            <code>app/api/copilotkit/[[...slug]]/route.ts</code>, but the
            callout directly under it says single-route needs no catch-all and
            the comment in the code says the same. Mounted here as titled.
          </li>
          <li>
            · The multi-route list at the top omits the thread and
            inspector-metadata routes that Runtime HTTP endpoints documents.
          </li>
          <li>
            · The hooks sample destructures <code>path</code>,{" "}
            <code>runtime</code> and <code>request</code> without using them —
            kept verbatim (lint warnings only).
          </li>
        </ul>
      </Callout>

      <Panel
        title="Every other adapter — reference code"
        description="Verbatim from the page, grouped by its section headings. These target other servers (Bun, Deno, Workers, Express, …) and are not runnable inside Next.js."
      >
        <div className="space-y-6">
          {sections.map((section) => (
            <section key={section}>
              <h3 className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-200">{section}</h3>
              <div className="space-y-3">
                {ADAPTER_SAMPLES.filter((s) => s.section === section).map((s, i) => (
                  <CodeBlock
                    key={`${section}-${i}`}
                    code={s.code}
                    language={s.language}
                    filename={[s.tab, s.title].filter(Boolean).join(" · ") || undefined}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </Panel>
    </>
  );
}
