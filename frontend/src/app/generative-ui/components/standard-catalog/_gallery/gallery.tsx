"use client";

/**
 * Harness code — NOT from the docs.
 *
 * An offline gallery of the standard catalog: every preview sample the 59
 * component sub-pages render, drawn by the real `standardUI` components with
 * no model in the loop. It does what the docs site's preview does: it builds
 * the sample's surface operations and hands them to the provider's surface
 * manager (`useGenerativeUIRuntime().manager.ingest`, a public hook), then
 * draws each one in a `GenerativeUISurface` target of the same id.
 *
 * Grouped like the doc sidebar (Layout, Text, Inputs, Data, Media, Feedback
 * and overlay, Composites); a sample sits in the group of the first component
 * it covers. The component index links every sub-page and its sample.
 */

import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import {
  GenerativeUISurface,
  exportA2UICatalog,
  standardUI,
  useGenerativeUIRuntime,
} from "@copilotkit/react-core/v2/generative-ui";
import { useLayoutEffect, useMemo, useState } from "react";

import { CATALOG_PAGES } from "./pages";
import { SAMPLES, type CatalogSample } from "./samples";

const DOC = "https://docs.copilotkit.ai/generative-ui/components/standard-catalog";
const GROUPS = ["Layout", "Text", "Inputs", "Data", "Media", "Feedback and overlay", "Composites"];
const THREAD = "harness-standard-catalog-gallery";

/** Structural parts documented on their parent's page. */
const PARENT: Record<string, string> = {
  GridItem: "Grid",
  FlowItem: "Flow",
  CarouselItem: "Carousel",
  CarouselMediaItem: "Carousel",
  TableSection: "Table",
  TableRow: "Table",
  TableCell: "Table",
  ListItem: "List",
  PopoverTrigger: "Popover",
  PopoverContent: "Popover",
};

const pageOf = (name: string) =>
  CATALOG_PAGES.find((p) => p.name === (PARENT[name] ?? name));

function groupOf(sample: CatalogSample): string {
  for (const c of sample.covers) {
    const page = pageOf(c);
    if (page) return page.group;
  }
  return "Layout";
}

function surfaceIdOf(index: number) {
  return `catalog-sample-${index + 1}`;
}

/** The sample's operations, built the way the doc preview builds them. */
function operationsOf(sample: CatalogSample, surfaceId: string) {
  return [
    { version: "1.0", createSurface: { surfaceId, catalogId: standardUI.id } },
    ...(sample.data === undefined
      ? []
      : [{ version: "1.0", updateDataModel: { surfaceId, path: "/", value: sample.data } }]),
    { version: "1.0", updateComponents: { surfaceId, components: sample.components } },
  ];
}

type Runtime = NonNullable<ReturnType<typeof useGenerativeUIRuntime>>;
type IngestContent = Parameters<Runtime["manager"]["ingest"]>[2];

function IngestSamples() {
  const runtime = useGenerativeUIRuntime();
  useLayoutEffect(() => {
    if (!runtime) return;
    runtime.manager.setActiveThread(THREAD);
    SAMPLES.forEach((sample, i) => {
      const surfaceId = surfaceIdOf(i);
      runtime.manager.ingest(THREAD, undefined, {
        surfaceId,
        target: surfaceId,
        catalogId: standardUI.id,
        operations: operationsOf(sample, surfaceId) as IngestContent["operations"],
        status: "ready",
        rejected: [],
      });
    });
  }, [runtime]);
  return null;
}

function SampleCard({ sample, index }: { sample: CatalogSample; index: number }) {
  const surfaceId = surfaceIdOf(index);
  return (
    <article
      id={surfaceId}
      data-sample={sample.title}
      className="scroll-mt-24 rounded-xl border border-slate-200 dark:border-slate-800"
    >
      <header className="flex flex-wrap items-center gap-2 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
        <h3 className="text-sm font-semibold">{sample.title}</h3>
        {sample.covers.map((c) => {
          const page = pageOf(c);
          const href = page
            ? `${DOC}/${page.slug}${PARENT[c] ? `#${c.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()}` : ""}`
            : DOC;
          return (
            <a
              key={c}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-300 px-2 py-0.5 font-mono text-[11px] text-[var(--accent)] dark:border-slate-700"
            >
              {c} ↗
            </a>
          );
        })}
      </header>
      <div className="p-4">
        <GenerativeUISurface id={surfaceId} autoScroll={false} />
      </div>
      <details className="border-t border-slate-200 px-4 py-2 text-xs dark:border-slate-800">
        <summary className="cursor-pointer text-slate-500">Surface operations</summary>
        <pre className="mt-2 max-h-80 overflow-auto rounded bg-slate-50 p-2 dark:bg-slate-900">
          {operationsOf(sample, surfaceId)
            .map((op) => JSON.stringify(op))
            .join("\n")}
        </pre>
      </details>
    </article>
  );
}

function ComponentIndex({ group }: { group: string }) {
  const exported = useMemo(() => {
    try {
      return exportA2UICatalog(standardUI) as { components?: Record<string, unknown> };
    } catch {
      return {};
    }
  }, []);
  const inPackage = new Set(Object.keys(exported.components ?? {}));

  return (
    <table className="w-full text-left text-xs">
      <thead className="text-slate-500">
        <tr>
          <th className="py-1 pr-3">Component (doc sub-page)</th>
          <th className="py-1 pr-3">What it is (doc)</th>
          <th className="py-1 pr-3">Slots / events</th>
          <th className="py-1 pr-3">In 1.89.0</th>
          <th className="py-1">Sample</th>
        </tr>
      </thead>
      <tbody>
        {CATALOG_PAGES.filter((p) => p.group === group).map((p) => {
          const sampleIndex = SAMPLES.findIndex((s) => s.covers.includes(p.name));
          return (
            <tr key={p.slug} className="border-t border-slate-200 align-top dark:border-slate-800">
              <td className="py-1.5 pr-3">
                <a
                  href={`${DOC}/${p.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[var(--accent)] underline underline-offset-2"
                >
                  {p.name}
                </a>
                {p.sub.length > 0 && (
                  <div className="mt-0.5 text-[11px] text-slate-500">+ {p.sub.join(", ")}</div>
                )}
              </td>
              <td className="py-1.5 pr-3 text-slate-700 dark:text-slate-300">{p.description}</td>
              <td className="py-1.5 pr-3 text-slate-500">
                {[...p.slots, ...p.events.map((e) => e.split(":")[0])].join(", ") || "—"}
              </td>
              <td className="py-1.5 pr-3" data-in-package={inPackage.has(p.name)}>
                {inPackage.size === 0 ? "?" : inPackage.has(p.name) ? "yes" : "MISSING"}
              </td>
              <td className="py-1.5">
                {sampleIndex >= 0 ? (
                  <a href={`#${surfaceIdOf(sampleIndex)}`} className="underline underline-offset-2">
                    {SAMPLES[sampleIndex].title}
                  </a>
                ) : (
                  "—"
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function StandardCatalogGallery({ runtimeUrl }: { runtimeUrl: string }) {
  const [group, setGroup] = useState(GROUPS[0]);
  const count = useMemo(() => {
    try {
      return Object.keys(
        (exportA2UICatalog(standardUI) as { components?: Record<string, unknown> }).components ?? {},
      ).length;
    } catch {
      return undefined;
    }
  }, []);

  return (
    // Harness: a provider of its own, so the gallery's thread never mixes with a chat.
    <CopilotKitProvider runtimeUrl={runtimeUrl} generativeUI={{ ui: standardUI }} enableInspector={false}>
      <IngestSamples />
      <div className="space-y-4">
        <p className="text-xs text-slate-500">
          {SAMPLES.length} preview samples · {CATALOG_PAGES.length} component sub-pages ·{" "}
          <span data-testid="standard-ui-count">
            {count ?? "?"} components in the installed <code>standardUI</code>
          </span>{" "}
          (the doc says 69).
        </p>
        <div role="tablist" className="flex flex-wrap gap-2">
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              role="tab"
              aria-selected={g === group}
              onClick={() => setGroup(g)}
              className={`rounded-md border px-3 py-1 text-xs font-medium ${
                g === group
                  ? "border-[var(--accent)] text-[var(--accent)]"
                  : "border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300"
              }`}
            >
              {g} ({CATALOG_PAGES.filter((p) => p.group === g).length})
            </button>
          ))}
        </div>
        <ComponentIndex group={group} />
        <div className="grid gap-4">
          {SAMPLES.map((sample, i) =>
            groupOf(sample) === group ? <SampleCard key={i} sample={sample} index={i} /> : null,
          )}
        </div>
      </div>
    </CopilotKitProvider>
  );
}
