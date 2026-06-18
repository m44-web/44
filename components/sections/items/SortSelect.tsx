"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { SortKey } from "@/lib/data/items";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "newest", label: "新着順" },
  { value: "popular", label: "人気順" },
  { value: "price-asc", label: "価格が安い順" },
  { value: "price-desc", label: "価格が高い順" },
];

/** URL の sort クエリを更新する小さなクライアントコンポーネント。 */
export function SortSelect() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const current = (searchParams.get("sort") as SortKey | null) ?? "newest";

  function onChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const params = new URLSearchParams(searchParams.toString());
    const value = e.target.value;
    if (value === "newest") {
      params.delete("sort");
    } else {
      params.set("sort", value);
    }
    const qs = params.toString();
    router.push(qs ? `/items?${qs}` : "/items", { scroll: false });
  }

  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">並び替え</span>
      <select
        value={current}
        onChange={onChange}
        aria-label="並び替え"
        className="cursor-pointer appearance-none rounded-lg border border-border bg-sub-bg py-2 pl-4 pr-9 text-sm text-text-primary transition-colors hover:border-accent/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
      >
        {sortOptions.map((o) => (
          <option key={o.value} value={o.value} className="bg-sub-bg text-text-primary">
            {o.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </span>
    </label>
  );
}
