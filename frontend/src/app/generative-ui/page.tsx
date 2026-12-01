import Link from "next/link";

import { RouteHeader } from "@/components/route-header";
import { Callout, KeyValue, Panel } from "@/components/ui";

export default function Page() {
  return (
    <>
      <RouteHeader path="/generative-ui" />

      <Panel title="What this sidebar entry resolves to">
        <KeyValue
          rows={[
            ["Request", <code key="r">https://docs.copilotkit.ai/generative-ui</code>],
            [
              "Lands on",
              <code key="l">https://docs.copilotkit.ai/generative-ui/tool-based</code>,
            ],
            ["Markdown", "generative-ui.md is byte-identical to generative-ui/tool-based.md (196 lines, title “Components as Tools”)"],
            ["Demo", "gen-ui-tool-based, same as Components as Tools"],
          ]}
        />
      </Panel>

      <Callout tone="warn" title="No separate overview content">
        <p>
          The sidebar shows an &ldquo;Overview&rdquo; entry above the Controlled folder,
          but the page behind it is Components as Tools. Nothing is tested here; the live
          feature is at{" "}
          <Link
            href="/generative-ui/tool-based"
            className="text-[var(--accent)] underline underline-offset-4"
          >
            /generative-ui/tool-based
          </Link>
          .
        </p>
      </Callout>
    </>
  );
}
