import Button from "./Button";
import { PropsWithChildren } from "react";
import { cn } from "@/lib/cn";

export default function EmptyState({
  title,
  description,
  action,
  className,
}: PropsWithChildren<{
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  className?: string;
}>) {
  return (
    <div className={cn("text-center p-6 rounded-xl border border-black/10 bg-white/40 dark:bg-white/5", className)}>
      <h3 className="font-semibold">{title}</h3>
      {description && (
        <p className="mt-1 text-sm text-black/70 dark:text-white/70">{description}</p>
      )}
      {action && (
        <div className="mt-3">
          <Button onClick={action.onClick}>{action.label}</Button>
        </div>
      )}
    </div>
  );
}


