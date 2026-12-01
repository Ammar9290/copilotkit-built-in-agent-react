import { RouteHeader } from "@/components/route-header";
import { SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/components/surfaces" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Generated UI outside the chat. A <code>GenerativeUISurface</code>{" "}
          marks an area of the page as a named target with an instruction-like
          description; the agent sees every mounted target on each run, can
          render into it, and can delete its surface to bring the app&apos;s
          fallback back. <code>components</code> limits what may go in a
          target, <code>autoScroll</code> turns off scroll-into-view, a keyed
          target per product keeps recommendations with their product, and an{" "}
          <code>errorBoundary</code> on the provider reports and replaces
          broken components.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "show me cheap running shoes",
              "show the featured products again",
              "recommend two products for the one I'm looking at",
              "write a short note in the notes area",
            ]}
            expect={
              <>
                1: the &quot;(app&apos;s own row)&quot; cards under Featured
                Products are replaced by an agent <code>ProductGrid</code> of{" "}
                <code>ProductCard</code>s (the fallback{" "}
                <code>[data-testid=product-row-fallback]</code> disappears). 2:
                the agent deletes that surface and the fallback row returns. 3:
                products render under the product page target, without the
                viewed product; switching product shows that product&apos;s own
                (empty) target. 4: the agent has only ProductGrid/ProductCard in
                this catalog, so expect it to say so or to use them.
              </>
            }
            fail="The chat answers in text and the row never changes: the target was not offered (check Inspector › Generative UI › Surfaces) or the agent did not get render_ui."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/generative-ui/components/surfaces/demo-chat/page.tsx" },
            { file: "frontend/src/app/generative-ui/components/surfaces/demo-chat/featured-products.tsx" },
            { file: "frontend/src/app/generative-ui/components/catalogs/demo-chat/catalog.tsx" },
            { file: "frontend/src/app/generative-ui/components/surfaces/demo-chat/surfaces.css" },
          ]}
        />
      </Panel>

      <Callout tone="warn" title="Doc gaps filled with labelled stand-ins">
        <ul className="space-y-1.5">
          <li>
            · <code>Product</code> and <code>ProductRow</code> are used by the
            React snippet but never defined; they come from{" "}
            <code>_shared/stand-ins.tsx</code>.
          </li>
          <li>
            · <code>shopUI</code> is imported from <code>./catalog</code>,
            which is the Catalogs page&apos;s file — reused from that route.
          </li>
          <li>
            · Its <code>ProductCard</code> description says to copy values
            &quot;from a product of a tool result&quot;, but no page publishes a
            product tool, so the agent invents names, prices and image URLs
            (images will usually be broken).
          </li>
        </ul>
      </Callout>

      <Callout tone="info" title="Not implemented here">
        <p>
          React Native-only material (<code>GenerativeUIActivity</code>,{" "}
          <code>HomeSurfaces</code>, <code>onGenerationStart</code> scrolling)
          and the Angular/Vue tabs.
        </p>
      </Callout>
    </>
  );
}
