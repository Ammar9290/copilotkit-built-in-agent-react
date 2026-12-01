import Link from "next/link";

import { Callout } from "@/components/ui";

/** Shared notes for the genui-main routes. */

export function TanStackBreak() {
  return (
    <Callout tone="warn" title="Blocked: installed @tanstack/ai is a major version ahead of the doc code">
      <p>
        This demo&apos;s backend is the Code tab&apos;s TanStack AI factory, kept as
        published. The showcase it comes from pins <code>@tanstack/ai@0.35.0</code> and{" "}
        <code>@tanstack/ai-openai@0.15.6</code>; this repo has <code>1.0.1</code> of both.
        In 1.x, <code>chat()</code> requires a <code>threadId</code> and throws{" "}
        <em>&ldquo;chat() needs a threadId&rdquo;</em> without one (tsc reports the same
        thing as TS2345). The doc code passes none, so the run errors as soon as the first
        message is sent. Not patched, because the doc code stays verbatim. Install the
        showcase pins to run it.
      </p>
    </Callout>
  );
}

export function DroppedPlumbing({ extra }: { extra?: React.ReactNode }) {
  return (
    <Callout tone="info" title="Showcase-only plumbing dropped">
      <p>
        <code>withForwardedHeaders</code> / <code>forwardingFetch</code> (aimock header
        forwarding), <code>withProbeCompat</code> (404→400 probe shim) and CVDIAG
        instrumentation are removed from the route and factories. Each removal is marked{" "}
        <code>[harness]</code> in the source. Factories live under{" "}
        <code>src/copilotkit/genui-main/factory/</code> instead of <code>src/lib/factory/</code>.
        {extra}
      </p>
    </Callout>
  );
}

export function AlsoTry({ links }: { links: { href: string; label: string }[] }) {
  return (
    <p className="text-sm text-slate-600 dark:text-slate-400">
      Other demos on this page:{" "}
      {links.map((l, i) => (
        <span key={l.href}>
          {i > 0 && " · "}
          <Link href={l.href} className="text-[var(--accent)] underline underline-offset-4">
            {l.label}
          </Link>
        </span>
      ))}
    </p>
  );
}
