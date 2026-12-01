/**
 * STAND-IN for the showcase's `@/components/ui/button` (a shadcn button the
 * docs never publish). Same props the auth demo uses: `size`, `variant`, and
 * everything a <button> takes.
 */
import type { ButtonHTMLAttributes } from "react";

export function Button({
  size = "default",
  variant = "default",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: "default" | "sm";
  variant?: "default" | "outline";
}) {
  const sizing = size === "sm" ? "px-2.5 py-1 text-xs" : "px-4 py-2 text-sm";
  const look =
    variant === "outline"
      ? "border border-current bg-transparent"
      : "bg-[var(--accent)] text-white";
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center rounded-md font-medium ${sizing} ${look} ${className}`}
    />
  );
}
