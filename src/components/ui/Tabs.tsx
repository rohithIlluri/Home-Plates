import { PropsWithChildren, useState } from "react";
import { cn } from "@/lib/cn";

export function Tabs({ defaultValue, onChange, className, children }: PropsWithChildren<{ defaultValue?: string; onChange?: (value: string) => void; className?: string }>) {
  const [value, setValue] = useState(defaultValue);
  return (
    <div className={cn("", className)} data-tabs-value={value} data-tabs>
      {children}
    </div>
  );
}

export function TabList({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <div className={cn("flex gap-1", className)}>{children}</div>;
}

export function Tab({ value, selected, onSelect, children }: PropsWithChildren<{ value: string; selected?: boolean; onSelect?: (value: string) => void }>) {
  return (
    <button
      onClick={() => onSelect?.(value)}
      className={cn(
        "px-3 h-9 rounded-lg text-sm border",
        selected
          ? "bg-[var(--accent)] text-[var(--accent-foreground)] border-transparent"
          : "border-black/10 bg-white/40 dark:bg-white/10 hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
      )}
    >
      {children}
    </button>
  );
}

export function TabPanels({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <div className={cn("mt-3", className)}>{children}</div>;
}

export default Tabs;


