import { PropsWithChildren } from "react";
import { cn } from "@/lib/cn";

type Variant = "info" | "success" | "warning" | "error";

const styles: Record<Variant, string> = {
  info: "bg-blue-50 text-blue-800 border-blue-200 dark:bg-[#0b0d11] dark:text-blue-300 dark:border-blue-900/40",
  success: "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-[#0b0d11] dark:text-emerald-300 dark:border-emerald-900/40",
  warning: "bg-amber-50 text-amber-900 border-amber-200 dark:bg-[#0b0d11] dark:text-amber-300 dark:border-amber-900/40",
  error: "bg-red-50 text-red-800 border-red-200 dark:bg-[#0b0d11] dark:text-red-300 dark:border-red-900/40",
};

export default function Alert({ variant = "info", title, children, className }: PropsWithChildren<{ variant?: Variant; title?: string; className?: string }>) {
  return (
    <div className={cn("rounded-lg border p-3 text-sm", styles[variant], className)}>
      {title && <div className="font-medium mb-1">{title}</div>}
      {children}
    </div>
  );
}


