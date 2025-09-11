import { forwardRef, SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {}

const base =
  "w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]";

export const Select = forwardRef<HTMLSelectElement, SelectProps>(({ className, children, ...props }, ref) => {
  return (
    <select ref={ref} className={cn(base, className)} {...props}>
      {children}
    </select>
  );
});

Select.displayName = "Select";

export default Select;


