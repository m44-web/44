import Link from "next/link";
import { getCategory } from "@/lib/data/categories";
import { getCondition } from "@/lib/data/conditions";
import { formatPrice } from "@/lib/format";
import type { ItemFilter } from "@/lib/data/items";
import { buildHref } from "./query";

type SearchParamsRecord = { [key: string]: string | string[] | undefined };

type Chip = { label: string; removeHref: string };

function ActiveChip({ chip }: { chip: Chip }) {
  return (
    <Link
      href={chip.removeHref}
      scroll={false}
      className="group inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent transition-colors hover:bg-accent/20"
    >
      {chip.label}
      <span aria-hidden className="text-accent/70 transition-colors group-hover:text-accent">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </span>
      <span className="sr-only">この条件を外す</span>
    </Link>
  );
}

export function ActiveFilters({
  sp,
  filter,
}: {
  sp: SearchParamsRecord;
  filter: ItemFilter;
}) {
  const chips: Chip[] = [];

  if (filter.q) {
    chips.push({ label: `「${filter.q}」`, removeHref: buildHref(sp, { q: undefined }) });
  }
  if (filter.category) {
    const cat = getCategory(filter.category);
    chips.push({
      label: cat ? `${cat.emoji} ${cat.name}` : filter.category,
      removeHref: buildHref(sp, { category: undefined }),
    });
  }
  if (filter.seller) {
    chips.push({
      label: filter.seller === "business" ? "法人（B2B）" : "個人（C2C）",
      removeHref: buildHref(sp, { seller: undefined }),
    });
  }
  if (filter.condition) {
    chips.push({
      label: getCondition(filter.condition).label,
      removeHref: buildHref(sp, { condition: undefined }),
    });
  }
  if (typeof filter.minPrice === "number") {
    chips.push({
      label: `${formatPrice(filter.minPrice)}以上`,
      removeHref: buildHref(sp, { min: undefined }),
    });
  }
  if (typeof filter.maxPrice === "number") {
    chips.push({
      label: `${formatPrice(filter.maxPrice)}以下`,
      removeHref: buildHref(sp, { max: undefined }),
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <ActiveChip key={chip.label} chip={chip} />
      ))}
      <Link
        href="/items"
        scroll={false}
        className="text-xs font-medium text-text-secondary underline-offset-4 transition-colors hover:text-text-primary hover:underline"
      >
        すべてクリア
      </Link>
    </div>
  );
}
