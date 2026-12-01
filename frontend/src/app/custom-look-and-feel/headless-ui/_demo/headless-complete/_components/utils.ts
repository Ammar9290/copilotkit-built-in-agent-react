// Verbatim copy of the showcase's `src/lib/utils.ts` (the standard shadcn
// `cn` helper). The docs never publish it; the headless-complete demo imports
// it as `@/lib/utils`, rewritten here to a relative path.
import { clsx } from "clsx";
import type { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
