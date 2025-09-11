import { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export default function Switch({ className, checked, onChange, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  return (
    <label className={cn("inline-flex items-center gap-2 cursor-pointer", className)}>
      <input type="checkbox" className="peer sr-only" checked={!!checked} onChange={onChange} {...props} />
      <span className="h-5 w-9 rounded-full bg-black/20 dark:bg-white/20 relative transition-colors peer-checked:bg-[var(--accent)]">
        <span className="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white dark:bg-[#0b0d11] transition-transform peer-checked:translate-x-4" />
      </span>
    </label>
  );
}


