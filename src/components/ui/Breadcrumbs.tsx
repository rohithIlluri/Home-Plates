import Link from "next/link";
import { cn } from "@/lib/cn";

export default function Breadcrumbs({
  items,
  className,
}: {
  items: Array<{ label: string; href?: string }>;
  className?: string;
}) {
  return (
    <nav className={cn("text-xs text-black/60 dark:text-white/60", className)} aria-label="Breadcrumb">
      <ol className="flex items-center gap-1">
        {items.map((it, i) => (
          <li key={i} className="inline-flex items-center gap-1">
            {it.href ? (
              <Link href={it.href} className="hover:text-[var(--accent)]">
                {it.label}
              </Link>
            ) : (
              <span>{it.label}</span>
            )}
            {i < items.length - 1 && <span>/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}


