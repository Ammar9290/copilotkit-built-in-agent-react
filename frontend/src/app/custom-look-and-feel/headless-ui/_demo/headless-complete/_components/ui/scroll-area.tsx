"use client";

// STAND-IN for the showcase's shadcn `@/components/ui/scroll-area` (Radix),
// which the docs never publish. Keeps the `data-slot="scroll-area-viewport"`
// element, because the demo's `useAutoScroll` hook looks it up by that
// attribute.
import * as React from "react";
import { cn } from "../utils";

export function ScrollArea({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div data-slot="scroll-area" className={cn("relative overflow-hidden", className)} {...props}>
      <div data-slot="scroll-area-viewport" className="size-full overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
