"use client";

import { PropsWithChildren, useEffect } from "react";
import { cn } from "@/lib/cn";

export default function Modal({
  open,
  onClose,
  children,
  className,
}: PropsWithChildren<{
  open: boolean;
  onClose: () => void;
  className?: string;
}>) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className={cn("relative z-10 w-full max-w-lg rounded-2xl border border-black/10 bg-white/90 dark:bg-[#0b0d11]/90 backdrop-blur-md p-4", className)}>
        {children}
      </div>
    </div>
  );
}


