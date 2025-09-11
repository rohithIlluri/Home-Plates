import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export default function FilterChip({
  selected,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean }) {
  return (
    <button
      className={cn(
        "px-3 h-8 rounded-full text-xs border transition-colors",
        selected
          ? "bg-[var(--accent)] text-[var(--accent-foreground)] border-transparent"
          : "border-black/10 bg-white/40 dark:bg-white/10 hover:border-[var(--accent)]/40 hover:text-[var(--accent)]",
        className
      )}
      {...props}
    />
  );
}


