import { forwardRef, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

const base =
  "w-full rounded-lg border border-black/10 bg-white/60 dark:bg-white/10 backdrop-blur-md p-2 text-sm focus:ring-2 focus:ring-[var(--accent)]";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => {
  return <textarea ref={ref} className={cn(base, className)} {...props} />;
});

Textarea.displayName = "Textarea";

export default Textarea;


