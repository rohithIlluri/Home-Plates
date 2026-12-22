import { PropsWithChildren } from "react";
import { cn } from "@/lib/cn";

export function Card({ children, className }: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={cn("rounded-2xl border border-black/10 bg-gradient-to-br from-white/60 to-white/40 dark:from-white/10 dark:to-white/5 backdrop-blur-md shadow-sm", className)}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <div className={cn("px-4 pt-4", className)}>{children}</div>;
}

export function CardTitle({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <h3 className={cn("text-base font-semibold", className)}>{children}</h3>;
}

export function CardContent({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <div className={cn("px-4 pb-4", className)}>{children}</div>;
}

export default Card;


