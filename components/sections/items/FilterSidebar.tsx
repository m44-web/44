import Link from "next/link";
import { categories } from "@/lib/data/categories";
import { conditions } from "@/lib/data/conditions";
import type { ItemFilter } from "@/lib/data/items";
import { buildHref, toggleHref } from "./query";

type SearchParamsRecord = { [key: string]: string | string[] | undefined };

type FilterLinkProps = {
  href: string;
  active: boolean;
  children: React.ReactNode;
};

function FilterLink({ href, active, children }: FilterLinkProps) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-pressed={active}
      className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
        active
          ? "bg-accent/15 font-medium text-accent ring-1 ring-inset ring-accent/30"
          : "text-text-secondary hover:bg-sub-bg hover:text-text-primary"
      }`}
    >
      {children}
    </Link>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-border pb-5">
      <h3 className="mb-2 font-display text-xs font-semibold uppercase tracking-widest text-text-secondary">
        {title}
      </h3>
      <div className="flex flex-col gap-0.5">{children}</div>
    </div>
  );
}

export function FilterSidebar({
  sp,
  filter,
}: {
  sp: SearchParamsRecord;
  filter: ItemFilter;
}) {
  return (
    <div className="flex flex-col gap-5">
      {/* カテゴリー */}
      <FilterGroup title="カテゴリー">
        <FilterLink href={buildHref(sp, { category: undefined })} active={!filter.category}>
          すべて
        </FilterLink>
        {categories.map((c) => {
          const active = filter.category === c.slug;
          return (
            <FilterLink
              key={c.slug}
              href={toggleHref(sp, "category", c.slug, active)}
              active={active}
            >
              <span className="mr-1.5">{c.emoji}</span>
              {c.name}
            </FilterLink>
          );
        })}
      </FilterGroup>

      {/* 出品者区分 */}
      <FilterGroup title="出品者区分">
        <FilterLink href={buildHref(sp, { seller: undefined })} active={!filter.seller}>
          すべて
        </FilterLink>
        <FilterLink
          href={toggleHref(sp, "seller", "individual", filter.seller === "individual")}
          active={filter.seller === "individual"}
        >
          <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-accent align-middle" />
          個人（C2C）
        </FilterLink>
        <FilterLink
          href={toggleHref(sp, "seller", "business", filter.seller === "business")}
          active={filter.seller === "business"}
        >
          <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-accent-2 align-middle" />
          法人（B2B）
        </FilterLink>
      </FilterGroup>

      {/* 商品の状態 */}
      <FilterGroup title="商品の状態">
        <FilterLink href={buildHref(sp, { condition: undefined })} active={!filter.condition}>
          すべて
        </FilterLink>
        {conditions.map((cond) => {
          const active = filter.condition === cond.value;
          return (
            <FilterLink
              key={cond.value}
              href={toggleHref(sp, "condition", cond.value, active)}
              active={active}
            >
              {cond.label}
            </FilterLink>
          );
        })}
      </FilterGroup>

      {/* 価格帯 */}
      <FilterGroup title="価格帯">
        <form action="/items" method="get" className="flex flex-col gap-2 px-1 pt-1">
          {/* 既存の検索条件を保持する hidden フィールド */}
          {filter.q && <input type="hidden" name="q" value={filter.q} />}
          {filter.category && <input type="hidden" name="category" value={filter.category} />}
          {filter.condition && <input type="hidden" name="condition" value={filter.condition} />}
          {filter.seller && <input type="hidden" name="seller" value={filter.seller} />}
          {filter.sort && <input type="hidden" name="sort" value={filter.sort} />}
          <div className="flex items-center gap-2">
            <input
              type="number"
              name="min"
              min={0}
              defaultValue={filter.minPrice ?? ""}
              placeholder="下限"
              aria-label="価格の下限"
              className="w-full rounded-lg border border-border bg-sub-bg px-2.5 py-1.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
            <span className="text-text-secondary">〜</span>
            <input
              type="number"
              name="max"
              min={0}
              defaultValue={filter.maxPrice ?? ""}
              placeholder="上限"
              aria-label="価格の上限"
              className="w-full rounded-lg border border-border bg-sub-bg px-2.5 py-1.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>
          <button
            type="submit"
            className="cursor-pointer rounded-lg border border-border bg-sub-bg px-3 py-1.5 text-sm text-text-primary transition-colors hover:border-accent/40 hover:text-accent"
          >
            価格で絞り込む
          </button>
        </form>
      </FilterGroup>

      {/* あんしん運営 */}
      <p className="px-1 text-xs leading-relaxed text-text-secondary">
        すべての取引は古物商許可をもつLITが運営。本人確認とあんしん補償で、はじめてでも安全にご利用いただけます。
      </p>
    </div>
  );
}
