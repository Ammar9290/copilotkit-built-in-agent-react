import { RouteHeader } from "@/components/route-header";
import { SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const DOC_SCRIPT = `const colorSchemeScript = \`(() => {
  const media = matchMedia("(prefers-color-scheme: dark)");
  const apply = () => document.documentElement.classList.toggle("dark", media.matches);
  apply();
  media.addEventListener("change", apply);
})();\`;

<head>
  <script dangerouslySetInnerHTML={{ __html: colorSchemeScript }} />
</head>;`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui/components/theming" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The standard components draw every color, radius, shadow and font
          from <code>--a2ui-*</code> CSS variables. The provider&apos;s{" "}
          <code>theme</code> sets them (typed keys, a <code>dark</code> block
          for dark-only values, and a MapLibre <code>mapStyle</code> per mode);
          dark mode follows a <code>dark</code> class on any ancestor; and the
          same variables can be set in CSS on <code>.a2ui-surface</code>, with
          the <code>theme</code> option winning.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Show a card with a slider for seats, a checkbox and a primary button",
              "Show a bar chart of sales for Q1–Q4",
              "[mapStyle] Show Paris and Lyon on a map",
            ]}
            expect={
              <>
                theme option / typed / CSS: the button and slider are amber
                (#d97706) instead of the default accent; the theme-option
                variant also uses Inter and 10px medium radii. Dark: ticking the
                checkbox turns the surface dark (#111827 / #1f2937) while the
                accent stays amber. mapStyle: the map fails to load its tiles
                (placeholder URLs) — expected.
              </>
            }
            fail="The accent stays the default color in every variant, or dark mode does not change the surface."
          />
        </div>
      </Panel>

      <Panel title="The demo">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/generative-ui/components/theming/demo-chat/page.tsx" },
            { file: "frontend/src/app/generative-ui/components/theming/demo-chat/theme.ts" },
            { file: "frontend/src/app/generative-ui/components/theming/demo-chat/theming.css" },
          ]}
        />
      </Panel>

      <Panel
        title="Follow the system setting — shown, not mounted"
        description="The page puts this script in the app's <head>; here <head> belongs to the shared root layout, so the demo toggles a wrapper's dark class instead."
      >
        <CodeBlock code={DOC_SCRIPT} language="tsx" filename="as published" />
      </Panel>

      <Callout tone="warn" title="Discrepancies and harness changes">
        <ul className="space-y-1.5">
          <li>
            · <code>mapStyle</code> URLs are the page&apos;s placeholders
            (<code>tiles.example.com</code>) and do not resolve.
          </li>
          <li>
            · <code>theming.css</code> is global once loaded, so it can tint
            surfaces on routes opened later in the same tab.
          </li>
          <li>· The per-mode and map snippets are bare <code>theme:</code> fragments, mounted in the page&apos;s provider line.</li>
        </ul>
      </Callout>
    </>
  );
}
