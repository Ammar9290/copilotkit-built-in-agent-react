"use client";

// STAND-IN for the showcase's shadcn `@/components/ui/badge`, which the docs
// never publish. Same `variant` names and `asChild` prop (clones the single
// child and merges the classes onto it), simplified styling.
import * as React from "react";
import { cn } from "../utils";

const VARIANTS = {
  default: "border-transparent bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900",
  secondary: "border-transparent bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100",
  destructive: "border-transparent bg-rose-600 text-white",
  outline: "border-slate-300 text-slate-700 dark:border-slate-600 dark:text-slate-200",
} as const;

export function Badge({
  className,
  variant = "default",
  asChild,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: keyof typeof VARIANTS;
  asChild?: boolean;
}) {
  const classes = cn(
    "inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap",
    VARIANTS[variant],
    className,
  );
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...props,
      className: cn(classes, children.props.className),
    } as Record<string, unknown>);
  }
  return (
    <span data-slot="badge" className={classes} {...props}>
      {children}
    </span>
  );
}
