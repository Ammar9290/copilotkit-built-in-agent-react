import type { RouteMeta } from "@/lib/nav-config";

const folder = "Declarative › Components and surfaces";

/**
 * Every live chat in this section runs the doc's TanStack factory agent, whose
 * published `chat({...})` call has no `threadId`. @tanstack/ai 1.0.1 throws
 * "chat() needs a threadId" for that (dist/esm/activities/chat/index.js), so
 * agent runs are expected to fail until the doc (or the lead) adds
 * `threadId: input.threadId`. Kept as published per the harness rules.
 */
const RUN_BROKEN =
  "Agent runs expected to fail: the published TanStack factory calls chat() without threadId, which @tanstack/ai 1.0.1 rejects at runtime (\"chat() needs a threadId\") and in tsc. Kept as published.";

/** Nav entries for this section, in doc-sidebar order. Edit only this file. */
export const routes: RouteMeta[] = [
  {
    path: "/generative-ui/components",
    hasDemo: true,
    nestedProvider: true,
    folder,
    title: "Components and surfaces",
    docPath: "/generative-ui/components",
    summary:
      "standardUI on the provider and a TanStack factory BuiltInAgent that forwards the runtime-injected render_ui tool and guide to the model.",
    status: "broken",
    statusNote: `${RUN_BROKEN} Runtime at /api/copilotkit-genui-components (doc code, basePath changed).`,
  },
  {
    path: "/generative-ui/components/surfaces",
    hasDemo: true,
    nestedProvider: true,
    folder,
    title: "Surfaces",
    docPath: "/generative-ui/components/surfaces",
    summary:
      "Named page targets (GenerativeUISurface) with descriptions, component limits, autoScroll off, per-item targets, and a provider errorBoundary.",
    status: "broken",
    statusNote: `${RUN_BROKEN} Product, ProductRow are stand-ins; shopUI comes from the Catalogs page.`,
  },
  {
    path: "/generative-ui/components/catalogs",
    hasDemo: true,
    nestedProvider: true,
    folder,
    title: "Catalogs",
    docPath: "/generative-ui/components/catalogs",
    summary:
      "createGenerativeUI catalogs: shopUI, extends-merged appUI, zod vs Valibot props, and exportA2UICatalog with parameterOrder and function caller fields.",
    status: "partial",
    statusNote: `The exportA2UICatalog variant runs offline. ${RUN_BROKEN} cartUI, Hero, Panel are stand-ins; the export is shown instead of written with fs.`,
  },
  {
    path: "/generative-ui/components/standard-catalog",
    hasDemo: true,
    nestedProvider: true,
    folder,
    title: "Standard catalog",
    docPath: "/generative-ui/components/standard-catalog",
    summary:
      "standardUI as is, extended, omitted and overridden — plus an offline gallery of every preview sample on the 59 component sub-pages (Box … ImageGrid), grouped like the sidebar.",
    status: "partial",
    statusNote: `One route covers the 59 sub-pages (no .md; samples taken from the docs' rendered bundle); the gallery runs offline. ${RUN_BROKEN}`,
  },
  {
    path: "/generative-ui/components/state-and-actions",
    hasDemo: true,
    nestedProvider: true,
    folder,
    title: "State and actions",
    docPath: "/generative-ui/components/state-and-actions",
    summary:
      "App state bound into props, browser functions fired by component events, a click that becomes a user message, and writable props that keep user input.",
    status: "broken",
    statusNote: `${RUN_BROKEN} Cart and some components/catalog wrappers are stand-ins (the page publishes fragments).`,
  },
  {
    path: "/generative-ui/components/theming",
    hasDemo: true,
    nestedProvider: true,
    folder,
    title: "Theming",
    docPath: "/generative-ui/components/theming",
    summary: "--a2ui-* variables through the theme option, a typed theme file, dark-only values, mapStyle, and CSS on .a2ui-surface.",
    status: "broken",
    statusNote: `${RUN_BROKEN} Dark mode via a wrapper class toggle (the head script is shown, not mounted); mapStyle URLs are doc placeholders.`,
  },
  {
    path: "/generative-ui/components/transports",
    hasDemo: true,
    nestedProvider: true,
    folder,
    title: "Transports",
    docPath: "/generative-ui/components/transports",
    summary: "Tool vs markdown transport, provider agentIds filtering, and the runtime's generativeUI: true option.",
    status: "broken",
    statusNote: `${RUN_BROKEN} generativeUI: true runtime at /api/copilotkit-genui-transports.`,
  },
  {
    path: "/generative-ui/components/markdown-mode",
    hasDemo: true,
    nestedProvider: true,
    folder,
    title: "Markdown mode",
    docPath: "/generative-ui/components/markdown-mode",
    summary: "The agent writes ```a2ui fences in its reply; also sendContext: false, a page target, and the page's example reply rendered offline.",
    status: "partial",
    statusNote: `The offline example-reply variant runs without a model. ${RUN_BROKEN}`,
  },
  {
    path: "/generative-ui/components/from-a2ui",
    hasDemo: true,
    nestedProvider: true,
    folder,
    title: "Adopt from A2UI",
    docPath: "/generative-ui/components/from-a2ui",
    summary: "The converted 'After' flights catalog running live; the v0.9 'Before' provider, runtime and catalog shown as reference.",
    status: "broken",
    statusNote: `${RUN_BROKEN} Airport and Arrow are stand-ins; Before is reference-only.`,
  },
];
