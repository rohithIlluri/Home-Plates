"use client";

import { PropsWithChildren, useState } from "react";
import { cn } from "@/lib/cn";

export default function Tooltip({ content, children, className }: PropsWithChildren<{ content: string; className?: string }>) {
  const [open, setOpen] = useState(false);
  return (
    <span
      className={cn("relative inline-flex", className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {children}
      {open && (
        <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-black/10 bg-white/90 dark:bg-[#0b0d11]/90 backdrop-blur-md text-xs px-2 py-1 shadow-sm">
          {content}
        </span>
      )}
    </span>
  );
}


