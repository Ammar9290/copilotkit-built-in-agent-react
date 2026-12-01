"use client";

import Link from "next/link";

import { DemoFrame } from "@/components/demo-frame";

import FrontendToolsDemo from "../_demo/frontend-tools-demo";

/**
 * The page's embedded demo (`frontend-tools`), copied byte-for-byte from the
 * showcase into `../_demo/`. It mounts its own `<CopilotKit agent="frontend_tools">`
 * (nestedProvider). The `frontend_tools` agent is the page's config-mode
 * BuiltInAgent (copilotkit/basics-more/frontend-tools-agents.ts).
 *
 * Harness CSS (layout only): the demo's Background is `h-screen`, which would
 * overflow under this frame's top bar.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/frontend-tools" subtitle="useFrontendTool · change_background · agent frontend_tools">
      <style>{`[data-harness-sample] .h-screen { height: 100% !important; }`}</style>
      <div data-harness-sample className="relative h-full">
        <FrontendToolsDemo />
        <Link
          href="/frontend-tools/demo-chat/async"
          className="absolute left-3 top-3 z-10 rounded bg-white/80 px-2 py-1 text-xs text-slate-700 underline"
        >
          Async handler demo →
        </Link>
      </div>
    </DemoFrame>
  );
}
