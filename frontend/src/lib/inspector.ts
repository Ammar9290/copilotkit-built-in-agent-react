import { ALL_ROUTES, demoPath } from "@/lib/nav-config";

/**
 * Demo routes whose doc code mounts its own provider (`<CopilotKit>` or
 * `<CopilotKitProvider>`), derived from `nestedProvider: true` in the nav.
 *
 * Every provider mounts its own Inspector in development unless told not to,
 * so a nested provider under the root one would put two Inspectors on the
 * page. The root provider turns its Inspector off on these paths. Match is by
 * prefix, so a demo path also covers anything under it.
 */
export const NESTED_PROVIDER_ROUTES: string[] = ALL_ROUTES.filter(
  (r) => r.nestedProvider,
)
  .map((r) => demoPath(r))
  .filter((p): p is string => Boolean(p));

export function rootInspectorEnabled(pathname: string | null): boolean | undefined {
  if (!pathname) return undefined;
  const nested = NESTED_PROVIDER_ROUTES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
  // `undefined` keeps the provider's own default: on in development only.
  return nested ? false : undefined;
}
