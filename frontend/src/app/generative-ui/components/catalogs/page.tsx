import { RouteHeader } from "@/components/route-header";
import { SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DOC_TYPED = `function ProductCard(props: GenerativeUIComponentProps<typeof shopUI, "ProductCard">) {
  props.price; // number
  props.color; // type error: not a prop of ProductCard
}`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/components/catalogs" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          A catalog is the list of components the agent may render, each with
          a description and a props schema; <code>createGenerativeUI</code>{" "}
          builds it once at module level and types each component&apos;s props
          from the schema. Catalogs merge with <code>extends</code>, accept any
          Standard Schema library that can emit JSON Schema (zod, Valibot), and
          export as an A2UI 1.0 catalog definition — with{" "}
          <code>parameterOrder</code> controlling positional order and function
          declarations carrying <code>allowedCallers</code> /{" "}
          <code>returnType</code>.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "[shopUI] Show me three running shoes in a product grid",
              "[appUI] Show a Hero titled Welcome back and a cart badge with 3 items",
              "[zod vs Valibot] Show one ZodProduct and one ValibotProduct, both 'Lamp' at 40",
              "[exportA2UICatalog] (no prompt — switch the three export buttons)",
            ]}
            expect={
              <>
                shopUI: a 2-column grid of cards (title, image, name, price). appUI:
                a large heading plus a black &quot;Cart: 3&quot; pill. Schemas: two{" "}
                <code>[data-testid=stand-in-product-card]</code> cards. Export:{" "}
                <code>[data-testid=catalog-export]</code> holds JSON with a{" "}
                <code>components</code> map; the Panel export lists properties
                in the order component, title, children, color.
              </>
            }
            fail="Text-only answers, or an Inspector rejection naming an unknown component."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/generative-ui/components/catalogs/demo-chat/page.tsx" },
            { file: "frontend/src/app/generative-ui/components/catalogs/demo-chat/catalog.tsx" },
            { file: "frontend/src/app/generative-ui/components/catalogs/demo-chat/combine.tsx" },
            { file: "frontend/src/app/generative-ui/components/catalogs/demo-chat/schema-libraries.tsx" },
            { file: "frontend/src/app/generative-ui/components/catalogs/demo-chat/export-view.tsx" },
          ]}
        />
      </Panel>

      <Panel
        title="Type your components — shown, not compiled"
        description="The snippet's second line is a deliberate type error, so it is displayed rather than built."
      >
        <CodeBlock code={DOC_TYPED} language="tsx" filename="as published" />
      </Panel>

      <Callout tone="warn" title="Discrepancies and harness changes">
        <ul className="space-y-1.5">
          <li>
            · Combine catalogs uses <code>cartUI</code>, <code>Hero</code> and{" "}
            <code>z</code> without defining or importing them (stand-ins +
            added import). Positional order uses an undefined{" "}
            <code>Panel</code> (stand-in).
          </li>
          <li>
            · Export writes with <code>fs.writeFileSync</code>; in the browser
            the JSON is shown instead.
          </li>
          <li>
            · The schema-library and functions snippets are bare{" "}
            <code>props:</code> / <code>functions:</code> fragments; the
            surrounding catalogs are harness code.
          </li>
          <li>
            · This repo has zod 4.6.7; <code>child()</code>/
            <code>childList()</code> need zod 3 schemas, so none of these
            catalogs use them.
          </li>
        </ul>
      </Callout>
    </>
  );
}
