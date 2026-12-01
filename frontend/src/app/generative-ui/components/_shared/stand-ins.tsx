"use client";

/**
 * Repo-authored stand-ins — NOT from the docs.
 *
 * The Components and surfaces pages publish fragments that use app pieces
 * they never define (`Product`, `ProductRow`, `Cart`, `Hero`, `Panel`,
 * `cartUI`, `productSchema`, `ProductCard` for some catalogs, `Airport`,
 * `Arrow`). Each one below is the smallest thing that lets the published
 * snippet run. Every use site imports from this file, so doc code and harness
 * code can be told apart by the import alone.
 */

import { useCallback, useState, type ReactNode } from "react";
import { z } from "zod";
import {
  createGenerativeUI,
  type GenerativeUIComponentProps,
} from "@copilotkit/react-core/v2/generative-ui";

/** Stand-in: `Product` is used by Surfaces but never defined there. */
export interface Product {
  id: string;
  name: string;
  price: number;
}

/** Stand-in: sample data for the page's own product row. */
export const PRODUCTS: Product[] = [
  { id: "p1", name: "Trail Runner", price: 120 },
  { id: "p2", name: "City Sneaker", price: 85 },
  { id: "p3", name: "Track Spike", price: 140 },
];

/** Stand-in: `ProductRow`, the fallback on Surfaces, is never defined there. */
export function ProductRow({ products }: { products: Product[] }) {
  return (
    <div data-testid="product-row-fallback" className="grid grid-cols-3 gap-3">
      {products.map((p) => (
        <div
          key={p.id}
          className="rounded-lg border border-slate-200 p-3 text-sm dark:border-slate-700"
        >
          <p className="font-medium">{p.name}</p>
          <p className="text-slate-500">${p.price}</p>
          <p className="text-xs text-slate-400">(app&apos;s own row)</p>
        </div>
      ))}
    </div>
  );
}

/** Stand-in: `Cart` is used by State and actions but never defined there. */
export interface Cart {
  items: { productId: string; quantity: number }[];
  addItem: (productId: string, quantity: number) => void;
}

/** Stand-in: a React-state cart behind the `Cart` shape. */
export function useCart(): Cart {
  const [items, setItems] = useState<Cart["items"]>([]);
  const addItem = useCallback((productId: string, quantity: number) => {
    setItems((prev) => {
      const found = prev.find((i) => i.productId === productId);
      if (!found) return [...prev, { productId, quantity }];
      return prev.map((i) =>
        i.productId === productId ? { ...i, quantity: i.quantity + quantity } : i,
      );
    });
  }, []);
  return { items, addItem };
}

/** Stand-in: shows the cart (app state) so a click's effect is visible. */
export function CartView({ cart, children }: { cart: Cart; children?: ReactNode }) {
  return (
    <div
      data-testid="cart-view"
      className="rounded-lg border border-slate-200 p-3 text-xs dark:border-slate-700"
    >
      <p className="font-semibold">Cart (app state, outside the agent)</p>
      {cart.items.length === 0 ? (
        <p className="text-slate-500">Empty</p>
      ) : (
        <ul>
          {cart.items.map((i) => (
            <li key={i.productId} className="font-mono">
              {i.productId} × {i.quantity}
            </li>
          ))}
        </ul>
      )}
      {children}
    </div>
  );
}

/** Stand-in: `Hero` is used by Catalogs › Combine catalogs but never defined. */
export function Hero({ title }: { title: string }) {
  return <h2 className="text-2xl font-bold">{title}</h2>;
}

/** Stand-in: `Panel` is used by Catalogs › Positional parameter order but never defined. */
export function Panel({
  title,
  color,
  children,
}: {
  title: string;
  color?: string;
  children?: ReactNode;
}) {
  return (
    <section style={{ borderColor: color }} className="rounded-lg border p-3">
      <h3 className="font-semibold">{title}</h3>
      {children}
    </section>
  );
}

/** Stand-in: `productSchema` is used by Standard catalog › Add your own components but never defined. */
export const productSchema = z.object({ name: z.string(), price: z.number() });

/** Stand-in: a `ProductCard` for catalogs whose page names one but prints none. */
export function StandInProductCard(props: {
  name?: string;
  price?: number;
  productId?: string;
  inCart?: number;
}) {
  return (
    <article
      data-testid="stand-in-product-card"
      className="rounded-lg border border-slate-200 p-3 text-sm dark:border-slate-700"
    >
      <h4 className="font-medium">{props.name}</h4>
      {props.price !== undefined && <p>${props.price}</p>}
      {props.productId !== undefined && (
        <p className="font-mono text-xs text-slate-500">{props.productId}</p>
      )}
      {props.inCart !== undefined && (
        <p data-testid="in-cart" className="text-xs text-slate-500">
          In cart: {props.inCart}
        </p>
      )}
    </article>
  );
}

/** Stand-in: `Airport` is used by Adopt from A2UI but never defined. */
export function Airport({ code, city }: { code: string; city: string }) {
  return (
    <div className="text-center">
      <p className="text-2xl font-bold">{code}</p>
      <p className="text-xs text-slate-500">{city}</p>
    </div>
  );
}

/** Stand-in: `Arrow` is used by Adopt from A2UI but never defined. */
export function Arrow() {
  return <span className="text-2xl">→</span>;
}

/**
 * Stand-in: `cartUI` is merged by Catalogs › Combine catalogs but never
 * defined. One component, so the merge has something to merge.
 */
function CartBadge({ count }: GenerativeUIComponentProps<typeof cartUI, "CartBadge">) {
  return (
    <span className="rounded-full bg-slate-900 px-2 py-0.5 text-xs text-white">
      Cart: {count}
    </span>
  );
}

export const cartUI = createGenerativeUI({
  id: "acme/cart@1",
  components: {
    CartBadge: {
      component: CartBadge,
      description: "A small badge with the number of items in the cart.",
      props: z.object({ count: z.number() }),
    },
  },
});
