"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Input, Select } from "@/components/ui";

export default function GlobalSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const [q, setQ] = useState(params.get("q") || "");
  const [category, setCategory] = useState(params.get("category") || "");
  const [maxPrice, setMaxPrice] = useState(params.get("maxPrice") || "");
  const [sort, setSort] = useState(params.get("sort") || "recommended");
  const [radius, setRadius] = useState(params.get("radius") || "");

  // Hide on auth/onboarding/new listing routes
  const hidden = useMemo(() => {
    if (!pathname) return false;
    return ["/login", "/signup", "/onboarding/location", "/listings/new"].some((p) => pathname.startsWith(p));
  }, [pathname]);

  useEffect(() => {
    setQ(params.get("q") || "");
    setCategory(params.get("category") || "");
    setMaxPrice(params.get("maxPrice") || "");
    setSort(params.get("sort") || "recommended");
    setRadius(params.get("radius") || "");
  }, [params]);

  if (hidden) return null;

  const apply = (next: Partial<Record<string, string>>) => {
    const sp = new URLSearchParams(Array.from(params.entries()));
    Object.entries(next).forEach(([k, v]) => {
      if (v && v.length) sp.set(k, v);
      else sp.delete(k);
    });
    router.replace(`${pathname}?${sp.toString()}`);
  };

  // If sort=nearest and radius is empty, set a sensible default of 10 miles
  useEffect(() => {
    if ((params.get("sort") || "") === "nearest" && !(params.get("radius") || "")) {
      const sp = new URLSearchParams(Array.from(params.entries()));
      sp.set("radius", "10");
      router.replace(`${pathname}?${sp.toString()}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.get("sort"), params.get("radius"), pathname]);

  return (
    <div className="px-4">
      <div className="max-w-5xl mx-auto rounded-2xl border border-black/10 bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-white/10 dark:to-white/10 p-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            placeholder="Search dishes or chefs"
            value={q}
            onChange={(e: any) => setQ(e.target.value)}
            onBlur={() => apply({ q })}
          />
          <div className="flex gap-2 overflow-x-auto sm:overflow-visible [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <Select value={category} onChange={(e: any) => { const v = e.target.value; setCategory(v); apply({ category: v }); }}>
              <option value="">All categories</option>
              <option value="baked">Baked</option>
              <option value="meal">Meals</option>
              <option value="dessert">Dessert</option>
              <option value="vegan">Vegan</option>
            </Select>
            <Select value={maxPrice} onChange={(e: any) => { const v = e.target.value; setMaxPrice(v); apply({ maxPrice: v }); }}>
              <option value="">Any price</option>
              <option value="10">Up to $10</option>
              <option value="20">Up to $20</option>
              <option value="35">Up to $35</option>
              <option value="50">Up to $50</option>
            </Select>
            <Select value={sort} onChange={(e: any) => { const v = e.target.value; setSort(v); apply({ sort: v }); }}>
              <option value="recommended">Recommended</option>
              <option value="nearest">Nearest</option>
              <option value="top">Top Rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </Select>
            <Select value={radius} onChange={(e: any) => { const v = e.target.value; setRadius(v); apply({ radius: v }); }}>
              <option value="">Any distance</option>
              <option value="5">Within 5 mi</option>
              <option value="10">Within 10 mi</option>
              <option value="25">Within 25 mi</option>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}


