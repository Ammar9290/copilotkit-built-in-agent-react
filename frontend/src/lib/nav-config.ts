/**
 * The nav, the route headers, and the README status table all read from here,
 * so a doc page and its implementation status are described exactly once.
 *
 * Route paths mirror the doc URLs under docs.copilotkit.ai. The built-in agent
 * is CopilotKit's own agent, so its docs sit at the root of the site rather than
 * under a framework slug — `docPath` values are therefore top-level paths.
 *
 * Groups follow the live sidebar's separators (Getting Started, Basics,
 * Generative UI, Interactivity, Agent capabilities, Backend). Each section's
 * entries live in `./nav/<section>.ts`; this file only assembles them.
 *
 * `offNav: true` marks pages that resolve fine but are absent from the sidebar.
 */

import { routes as backend } from "./nav/backend";
import { gettingStarted as gettingStartedMore, routes as basicsMore } from "./nav/basics-more";
import { routes as capabilities } from "./nav/capabilities";
import { routes as chat } from "./nav/chat";
import { routes as genuiComponents } from "./nav/genui-components";
import { declarativeTail, head as genuiHead, openEnded } from "./nav/genui-main";
import { routes as interactivity } from "./nav/interactivity";

/**
 * There is exactly one doc-sync date in this repo, and it is not here: it is
 * `syncedAt` in `doc-snapshot/manifest.json`, written every time the sync
 * button runs.
 */
export const DOCS_ROOT = "https://docs.copilotkit.ai/quickstart";

export type RouteStatus = "working" | "partial" | "reference" | "broken" | "not-started";

export interface RouteMeta {
  path: string;
  title: string;
  docPath: string;
  summary: string;
  status: RouteStatus;
  statusNote?: string;
  offNav?: boolean;
  /** The doc sidebar folder the page sits in, under its group's separator. */
  folder?: string;
  /** Owns a live surface at `<path>/demo-chat`. */
  hasDemo?: boolean;
  /** The demo's doc code mounts its own CopilotKit provider (root Inspector is switched off there). */
  nestedProvider?: boolean;
}

export function demoPath(route: RouteMeta): string | undefined {
  if (!route.hasDemo) return undefined;
  return route.path === "/" ? "/demo-chat" : `${route.path}/demo-chat`;
}

export interface NavGroup {
  title: string;
  routes: RouteMeta[];
}

export const NAV: NavGroup[] = [
  {
    title: "Getting Started",
    routes: [
      {
        path: "/",
        title: "Introduction",
        docPath: "/quickstart",
        summary: "What this harness covers and how the pieces fit together.",
        status: "reference",
        statusNote: "Landing page — orientation and doc-drift readout.",
      },
      {
        path: "/quickstart",
        hasDemo: true,
        title: "Quickstart",
        docPath: "/quickstart",
        summary:
          "A BuiltInAgent registered as `default` on the runtime and driven by a CopilotSidebar — the whole stack in four files.",
        status: "not-started",
      },
      ...gettingStartedMore,
    ],
  },
  { title: "Basics", routes: [...chat, ...basicsMore] },
  {
    title: "Generative UI",
    routes: [...genuiHead, ...genuiComponents, ...declarativeTail, ...openEnded],
  },
  { title: "Interactivity", routes: interactivity },
  { title: "Agent capabilities", routes: capabilities },
  { title: "Backend", routes: backend },
  {
    title: "Doc Sync",
    routes: [
      {
        path: "/doc-sync",
        title: "Doc drift",
        docPath: "/quickstart",
        summary:
          "Re-fetches the markdown behind every tracked doc page and diffs it against the stored snapshot, flagging changes inside code blocks.",
        status: "reference",
      },
    ],
  },
];

export const ALL_ROUTES: RouteMeta[] = NAV.flatMap((g) => g.routes);

export function findRoute(path: string): RouteMeta | undefined {
  return ALL_ROUTES.find((r) => r.path === path);
}

export function docUrl(route: RouteMeta): string {
  return `https://docs.copilotkit.ai${route.docPath}`;
}

export const STATUS_LABEL: Record<RouteStatus, string> = {
  working: "Working",
  partial: "Partial",
  reference: "Reference",
  broken: "Broken",
  "not-started": "Not started",
};
