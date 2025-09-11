import { PropsWithChildren } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "accent" | "neutral" | "outline";

export default function Badge({ children, className, variant = "accent" }: PropsWithChildren<{ className?: string; variant?: BadgeVariant }>) {
  const style =
    variant === "accent"
      ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
      : variant === "neutral"
      ? "bg-black/5 dark:bg-white/10 text-black/70 dark:text-white/70"
      : "border border-black/20 text-black/70 dark:text-white/70";
  return (
    <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", style, className)}>
      {children}
    </span>
  );
}


