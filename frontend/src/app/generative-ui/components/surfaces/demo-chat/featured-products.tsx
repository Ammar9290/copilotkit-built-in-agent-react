"use client";

// Surfaces › Add a page target (React tab), verbatim. The doc file is
// `app/page.tsx` and imports `shopUI` from "./catalog" (the Catalogs page's
// catalog). `Product` and `ProductRow` are used but never defined on the
// page: they come from the labelled stand-ins.
import { GenerativeUISurface } from "@copilotkit/react-core/v2/generative-ui";
import { shopUI } from "../../catalogs/demo-chat/catalog";

import { ProductRow, type Product } from "../../_shared/stand-ins";

export function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <GenerativeUISurface
      id="featured"
      ui={shopUI}
      description="The Featured Products row of the home page. When the customer asks to see products here, show them as a ProductGrid with one ProductCard for each product. When they ask for the featured products again, delete this surface."
      components={["ProductGrid", "ProductCard"]}
      fallback={<ProductRow products={products} />}
    />
  );
}
