"use client";

// STAND-IN for the showcase's shadcn `@/components/ui/textarea`, which the
// docs never publish.
import * as React from "react";
import { cn } from "../utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(function Textarea({ className, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      data-slot="textarea"
      className={cn(
        "flex min-h-16 w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-slate-400 disabled:opacity-50 dark:border-slate-700",
        className,
      )}
      {...props}
    />
  );
});
