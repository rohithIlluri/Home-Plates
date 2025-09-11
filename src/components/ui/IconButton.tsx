import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export default function IconButton({ className, children, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center h-9 w-9 rounded-lg border border-black/10 bg-white/40 dark:bg-white/10 hover:border-[var(--accent)]/40 hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}


