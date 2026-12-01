"use client";

import { DemoFrame } from "@/components/demo-frame";

import FrontendToolsAsyncDemo from "../../_demo/async/frontend-tools-async-demo";

/**
 * The showcase's `frontend-tools-async` demo, copied byte-for-byte into
 * `../../_demo/async/`. Not embedded on the Frontend Tools page itself (it is
 * only listed in the page's demo manifest); included because its async
 * handler + `render` is the other half of the hook's surface.
 *
 * Its agent id `frontend-tools-async` is backed by the page's FACTORY-mode
 * BuiltInAgent (AI SDK `streamText` + `convertToolsToVercelAITools(input.tools)`),
 * so this demo also proves the factory forwards frontend tools.
 *
 * Harness CSS (layout only): the demo's wrapper is `h-screen`.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/frontend-tools" subtitle="async handler + render · query_notes · agent frontend-tools-async (factory mode)">
      <style>{`[data-harness-sample] .h-screen { height: 100% !important; }`}</style>
      <div data-harness-sample className="h-full">
        <FrontendToolsAsyncDemo />
      </div>
    </DemoFrame>
  );
}
