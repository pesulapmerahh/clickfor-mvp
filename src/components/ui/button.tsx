import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type ButtonTone = "default" | "primary" | "secondary" | "ghost" | "outline" | "dark";

const buttonTone: Record<ButtonTone, string> = {
  default:
    "border-primary bg-primary text-primary-foreground hover:bg-primary/85 shadow-sm hover:shadow-md hover:shadow-primary/20",
  primary:
    "border-primary bg-primary text-primary-foreground hover:bg-primary/85 shadow-sm hover:shadow-md hover:shadow-primary/20",
  secondary:
    "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/75",
  ghost: "border-transparent bg-transparent hover:bg-muted hover:text-foreground",
  outline:
    "border-border bg-background hover:bg-muted hover:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
  dark: "border-zinc-900 bg-zinc-950 text-white hover:bg-zinc-800 dark:border-white/10",
};

export function Button({
  className,
  tone = "default",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: ButtonTone }) {
  return (
    <button
      className={cn(
        "group/button inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium whitespace-nowrap transition-all duration-200 outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        buttonTone[tone],
        className
      )}
      {...props}
    />
  );
}

export function LinkButton({
  className,
  tone = "default",
  ...props
}: LinkProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    tone?: ButtonTone;
  }) {
  return (
    <Link
      className={cn(
        "group/button inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium whitespace-nowrap transition-all duration-200 outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        buttonTone[tone],
        className
      )}
      {...props}
    />
  );
}
