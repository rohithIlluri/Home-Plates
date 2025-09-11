import { LabelHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {}

export default function Label({ className, ...props }: LabelProps) {
  return <label className={cn("text-xs font-medium text-black/70 dark:text-white/70", className)} {...props} />;
}


