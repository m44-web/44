import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ItemCard } from "@/components/ui/ItemCard";
import { filterAndSortItems } from "@/lib/data/items";
import { getCategory } from "@/lib/data/categories";
import { formatNumber } from "@/lib/format";
import { FilterSidebar } from "@/components/sections/items/FilterSidebar";
import { ActiveFilters } from "@/components/sections/items/ActiveFilters";
import { SortSelect } from "@/components/sections/items/SortSelect";
import { parseFilter } from "@/components/sections/items/query";

export const metadata: Metadata = {
  title: "商品をさがす",
  description:
    "LIT MARKETで中古品をさがす。個人（C2C）・法人（B2B）の出品を、カテゴリー・状態・価格で絞り込み。古物商運営のあんしんマーケット。",
};

type SearchParams = { [key: string]: string | string[] | undefined };

export default async function ItemsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const filter = parseFilter(sp);
  const results = filterAndSortItems(filter);

  const category = filter.category ? getCategory(filter.category) : undefined;

  let heading = "すべての商品";
  if (filter.q) heading = `「${filter.q}」の検索結果`;
  else if (category) heading = category.name;
  else if (filter.seller === "business") heading = "法人（B2B）の商品";
  else if (filter.seller === "individual") heading = "個人（C2C）の商品";

  return (
    <section className="py-10 sm:py-12">
      <Container>
        {/* result header */}
        <div className="mb-6">
          <p className="font-display text-xs font-semibold uppercase tracking-widest text-accent">
            商品をさがす
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                {heading}
              </h1>
              <p className="mt-1 text-sm text-text-secondary">
                {formatNumber(results.length)}件の商品
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-sm text-text-secondary sm:inline">並び替え</span>
              <SortSelect />
            </div>
          </div>

          <div className="mt-4">
            <ActiveFilters sp={sp} filter={filter} />
          </div>
        </div>

        {/* mobile filter toggle (no JS) */}
        <details className="mb-6 rounded-xl border border-border bg-card-bg lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium text-text-primary">
            <span className="inline-flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="7" y1="12" x2="17" y2="12" />
                <line x1="10" y1="18" x2="14" y2="18" />
              </svg>
              絞り込み
            </span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-text-secondary"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </summary>
          <div className="border-t border-border p-4">
            <FilterSidebar sp={sp} filter={filter} />
          </div>
        </details>

        <div className="flex gap-8">
          {/* desktop sidebar */}
          <aside className="hidden w-60 shrink-0 lg:block">
            <div className="sticky top-[88px]">
              <FilterSidebar sp={sp} filter={filter} />
            </div>
          </aside>

          {/* grid */}
          <div className="min-w-0 flex-1">
            {results.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card-bg/50 px-6 py-20 text-center">
                <div className="mb-4 text-5xl" aria-hidden>
                  🔍
                </div>
                <h2 className="text-lg font-semibold text-text-primary">
                  条件に合う商品が見つかりませんでした
                </h2>
                <p className="mt-2 max-w-sm text-sm text-text-secondary">
                  キーワードや絞り込み条件を変えてお試しください。
                </p>
                <Link
                  href="/items"
                  className="mt-6 inline-flex items-center justify-center rounded-lg border border-accent px-5 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent/10"
                >
                  すべての商品を見る
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {results.map((item) => (
                  <ItemCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
