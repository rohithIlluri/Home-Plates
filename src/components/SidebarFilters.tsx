"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function SidebarFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const category = params.get("category") || "";
  const maxPrice = params.get("maxPrice") || "";

  const cats = useMemo(
    () => [
      { key: "meal", label: "Meals" },
      { key: "baked", label: "Baked" },
      { key: "dessert", label: "Dessert" },
      { key: "vegan", label: "Vegan" },
      { key: "snack", label: "Snacks" },
    ],
    []
  );

  const setParam = (k: string, v: string) => {
    const sp = new URLSearchParams(Array.from(params.entries()));
    if (v) sp.set(k, v);
    else sp.delete(k);
    router.replace(`${pathname}?${sp.toString()}`);
  };

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-20 space-y-3">
        <div className="rounded-2xl border border-black/10 bg-gradient-to-br from-white/60 to-white/40 dark:from-white/10 dark:to-white/5 backdrop-blur-md p-3">
          <div className="text-sm font-semibold mb-2">Cuisines</div>
          <div className="flex flex-col gap-1">
            {cats.map((c) => (
              <button
                key={c.key}
                onClick={() => setParam("category", category === c.key ? "" : c.key)}
                className={`text-xs text-left rounded-lg px-2 py-1 border transition-colors ${
                  category === c.key
                    ? "border-[var(--accent)]/40 text-[var(--accent)] bg-white/60 dark:bg-white/10"
                    : "border-black/10 bg-white/40 dark:bg-white/5 hover:border-[var(--accent)]/30"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-black/10 bg-gradient-to-br from-white/60 to-white/40 dark:from-white/10 dark:to-white/5 backdrop-blur-md p-3">
          <div className="text-sm font-semibold mb-2">Price</div>
          <div className="flex flex-col gap-1">
            {["10", "20", "35", "50"].map((p) => (
              <button
                key={p}
                onClick={() => setParam("maxPrice", maxPrice === p ? "" : p)}
                className={`text-xs text-left rounded-lg px-2 py-1 border transition-colors ${
                  maxPrice === p
                    ? "border-[var(--accent)]/40 text-[var(--accent)] bg-white/60 dark:bg-white/10"
                    : "border-black/10 bg-white/40 dark:bg-white/5 hover:border-[var(--accent)]/30"
                }`}
              >
                Up to ${p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}


