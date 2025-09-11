import { PropsWithChildren } from "react";
import { cn } from "@/lib/cn";

export function Table({ className, children }: PropsWithChildren<{ className?: string }>) {
  return (
    <table className={cn("w-full text-sm", className)}>{children}</table>
  );
}

export function Thead({ className, children }: PropsWithChildren<{ className?: string }>) {
  return <thead className={cn("text-left text-black/70 dark:text-white/70", className)}>{children}</thead>;
}

export function Tbody({ className, children }: PropsWithChildren<{ className?: string }>) {
  return <tbody className={cn("", className)}>{children}</tbody>;
}

export function Tr({ className, children }: PropsWithChildren<{ className?: string }>) {
  return <tr className={cn("border-b border-black/10 last:border-b-0", className)}>{children}</tr>;
}

export function Th({ className, children }: PropsWithChildren<{ className?: string }>) {
  return <th className={cn("px-3 py-2 font-medium", className)}>{children}</th>;
}

export function Td({ className, children }: PropsWithChildren<{ className?: string }>) {
  return <td className={cn("px-3 py-2", className)}>{children}</td>;
}

export default Table;


