import { RouteHeader } from "@/components/route-header";
import { SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

import { GENUI_RUNTIME_URL } from "../_shared/runtime-url";
import { StandardCatalogGallery } from "./_gallery/gallery";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/components/standard-catalog" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <code>standardUI</code> is a ready-made catalog (layout, text,
          inputs, data, media, feedback and overlays, composites) that the
          agent already knows how to drive. It includes the A2UI 1.0 basic
          catalog under its A2UI names. You can stack your own components on
          it with <code>extends</code>, shrink the prompt with{" "}
          <code>omit</code>, and swap the renderer of a standard component
          with <code>overrides</code> while the agent keeps seeing the same
          props. This one route also stands in for the 59 component
          sub-pages: the gallery below renders every preview sample they show
          and links each sub-page.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "[standardUI] Build a pricing configurator: a seats slider, an annual-billing checkbox and the computed total",
              "[standardUI] Show a bar chart of monthly signups for the last 6 months",
              "[+ ProductCard] Show a ProductCard for a desk lamp at 49",
              "[omit] Show Paris on a map",
              "[override Card] Put a short welcome message and a button in a card",
            ]}
            expect={
              <>
                Configurator: slider + checkbox whose total recomputes in the
                browser as you drag (no new agent turn). Chart: an SVG chart
                (recharts). ProductCard: a{" "}
                <code>[data-testid=stand-in-product-card]</code>. Omit: no map
                is drawn — the agent says it cannot, or falls back to text/a
                list. Override: the card has the rounded-2xl/p-6/shadow look of{" "}
                <code>MyCard</code>. Gallery: every sample card shows rendered
                components, not an empty box.
              </>
            }
            fail="A gallery card stays empty (operation rejected — open Inspector › Generative UI › Surfaces), or the agent answers only in text."
          />
        </div>
      </Panel>

      <Panel
        title="Gallery — all standard-catalog sub-pages"
        description="Grouped like the doc sidebar. Each sample is drawn by the installed standardUI from the same operations the doc's preview builds; open 'Surface operations' to copy them."
      >
        <StandardCatalogGallery runtimeUrl={GENUI_RUNTIME_URL} />
      </Panel>

      <Panel title="The demo">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/generative-ui/components/standard-catalog/demo-chat/page.tsx" },
            { file: "frontend/src/app/generative-ui/components/standard-catalog/demo-chat/catalogs.tsx" },
            { file: "frontend/src/app/generative-ui/components/standard-catalog/_gallery/gallery.tsx" },
          ]}
          note={
            <>
              Sample data: <code>_gallery/samples.ts</code> (the doc
              site&apos;s preview samples) and <code>_gallery/pages.ts</code>{" "}
              (sidebar tree and per-page descriptions), both read from the
              rendered docs on 2026-11-20.
            </>
          }
        />
      </Panel>

      <Callout tone="warn" title="Discrepancies and harness changes">
        <ul className="space-y-1.5">
          <li>
            · The 59 sub-pages have no markdown and render their preview
            client-side. Their samples were taken from the docs&apos; JS
            bundle (parsed as data, not executed). The doc preview isolates
            the subtree of the component a page is about; the gallery draws
            each whole sample once and tags every component it covers.
          </li>
          <li>
            · The three snippets each declare <code>export const appUI</code>;
            here they are separate <code>const</code>s exported under three
            names so they can coexist. <code>ProductCard</code> and{" "}
            <code>productSchema</code> are never defined on the page
            (stand-ins).
          </li>
          <li>
            · The page says 69 components; the gallery prints the count the
            installed <code>standardUI</code> exports, and the index flags any
            sub-page component missing from it.
          </li>
          <li>
            · <code>Map</code> needs <code>maplibre-gl</code> (installed here);
            Video embeds only YouTube.
          </li>
        </ul>
      </Callout>
    </>
  );
}
