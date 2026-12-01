/**
 * STAND-IN for the showcase's `@/components/ui/card` (shadcn, never published
 * by the docs). Plain styled wrappers with the same component names.
 */
import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLDivElement>;

export function Card({ className = "", ...props }: Props) {
  return (
    <div
      {...props}
      className={`rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 ${className}`}
    />
  );
}

export function CardHeader({ className = "", ...props }: Props) {
  return <div {...props} className={`space-y-1.5 p-6 ${className}`} />;
}

export function CardTitle({ className = "", ...props }: Props) {
  return <div {...props} className={`text-lg font-semibold ${className}`} />;
}

export function CardDescription({ className = "", ...props }: Props) {
  return <div {...props} className={`text-sm text-slate-600 dark:text-slate-400 ${className}`} />;
}

export function CardContent({ className = "", ...props }: Props) {
  return <div {...props} className={`px-6 pb-6 ${className}`} />;
}

export function CardFooter({ className = "", ...props }: Props) {
  return <div {...props} className={`flex items-center px-6 pb-6 ${className}`} />;
}
