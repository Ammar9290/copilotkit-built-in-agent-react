"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { GenerativeUISurface } from "@copilotkit/react-core/v2/generative-ui";
import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

import { shopUI } from "../../catalogs/demo-chat/catalog";
import { GENUI_RUNTIME_URL, PageWithChat } from "../../_shared/variant-demo";
import { PRODUCTS } from "../../_shared/stand-ins";
import { FeaturedProducts } from "./featured-products";
import "./surfaces.css";

/**
 * Surfaces, assembled from the page's React snippets:
 *
 * - the provider is "When a component fails" (shopUI + errorBoundary), as
 *   published apart from `runtimeUrl`;
 * - `FeaturedProducts` is "Add a page target" (and "Limit the components");
 * - the `sidebar-notes` target is "Scroll to the surface" (`autoScroll={false}`);
 * - the per-product `recommendations-…` target is "One target for each item";
 * - `surfaces.css` is the sticky-header `scroll-margin-top` rule.
 *
 * Harness-only: the product picker, the headings, and the two-column layout.
 */
export default function DemoPage() {
  const [productId, setProductId] = useState(PRODUCTS[0].id);
  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];

  return (
    <DemoFrame parentPath="/generative-ui/components/surfaces" subtitle="page targets · shopUI · errorBoundary">
      {/* Surfaces › When a component fails (React tab). Harness glue: runtimeUrl. */}
      <CopilotKitProvider
        runtimeUrl={GENUI_RUNTIME_URL}
        generativeUI={{
          ui: shopUI,
          errorBoundary: {
            onError: (info) => console.warn(info.kind, info.surfaceId, info.error.message),
            fallback: ({ retry }) => <button onClick={retry}>Try again</button>,
          },
        }}
      >
        <PageWithChat
          page={
            <div className="space-y-6">
              <section>
                <h2 className="mb-2 text-sm font-semibold">
                  Featured Products — target <code>featured</code>
                </h2>
                <FeaturedProducts products={PRODUCTS} />
              </section>

              <section>
                <h2 className="mb-2 text-sm font-semibold">
                  Product page — target <code>recommendations-{product.id}</code>
                </h2>
                <div className="mb-2 flex gap-2">
                  {PRODUCTS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setProductId(p.id)}
                      className={`rounded border px-2 py-1 text-xs ${
                        p.id === product.id ? "border-[var(--accent)] text-[var(--accent)]" : "border-slate-300"
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
                <p className="text-sm">
                  Viewing <strong>{product.name}</strong> (${product.price})
                </p>
                {/* Surfaces › One target for each item (React tab), verbatim. */}
                <GenerativeUISurface
                  key={product.id}
                  id={`recommendations-${product.id}`}
                  description={`The "You might also like" row under ${product.name}. Show related products here. Never include ${product.name} itself.`}
                />
              </section>

              <section>
                <h2 className="mb-2 text-sm font-semibold">
                  Notes — target <code>sidebar-notes</code> (no auto-scroll)
                </h2>
                {/* Surfaces › Scroll to the surface (React tab), verbatim. */}
                <GenerativeUISurface id="sidebar-notes" autoScroll={false} />
              </section>
            </div>
          }
          chat={<CopilotChat />}
        />
      </CopilotKitProvider>
    </DemoFrame>
  );
}
