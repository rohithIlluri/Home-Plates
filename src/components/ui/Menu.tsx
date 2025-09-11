"use client";

import { PropsWithChildren, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export function Menu({
  trigger,
  children,
  className,
}: PropsWithChildren<{ trigger: React.ReactNode; className?: string }>) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <div ref={ref} className="relative inline-block">
      <div onClick={() => setOpen((o) => !o)}>{trigger}</div>
      {open && (
        <div className={cn("absolute right-0 mt-2 min-w-40 rounded-lg border border-black/10 bg-white/90 dark:bg-[#0b0d11]/90 backdrop-blur-md shadow-sm p-1 z-50", className)}>
          {children}
        </div>
      )}
    </div>
  );
}

export function MenuItem({ onClick, children }: { onClick?: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-black/5 dark:hover:bg-white/5"
    >
      {children}
    </button>
  );
}

export default Menu;


