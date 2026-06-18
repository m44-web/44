import type { ItemFilter } from "@/lib/data/items";
import type { ItemCondition } from "@/lib/data/conditions";
import type { SellerType, SortKey } from "@/lib/data/items";

/** URL の searchParams（await 済み）から型付きの ItemFilter を組み立てる。 */
export function parseFilter(sp: {
  [key: string]: string | string[] | undefined;
}): ItemFilter {
  const str = (v: string | string[] | undefined): string | undefined => {
    const s = Array.isArray(v) ? v[0] : v;
    const t = s?.trim();
    return t ? t : undefined;
  };
  const num = (v: string | string[] | undefined): number | undefined => {
    const s = str(v);
    if (s === undefined) return undefined;
    const n = Number(s);
    return Number.isFinite(n) && n >= 0 ? n : undefined;
  };

  const conditionValues: ItemCondition[] = ["new", "like-new", "good", "fair", "used"];
  const rawCondition = str(sp.condition) as ItemCondition | undefined;
  const condition = rawCondition && conditionValues.includes(rawCondition) ? rawCondition : undefined;

  const rawSeller = str(sp.seller);
  const seller: SellerType | undefined =
    rawSeller === "individual" || rawSeller === "business" ? rawSeller : undefined;

  const sortValues: SortKey[] = ["newest", "popular", "price-asc", "price-desc"];
  const rawSort = str(sp.sort) as SortKey | undefined;
  const sort = rawSort && sortValues.includes(rawSort) ? rawSort : undefined;

  return {
    q: str(sp.q),
    category: str(sp.category),
    condition,
    seller,
    minPrice: num(sp.min),
    maxPrice: num(sp.max),
    sort,
  };
}

/** 現在の searchParams レコードを基に、指定キーを上書き／削除した href を作る。 */
export function buildHref(
  sp: { [key: string]: string | string[] | undefined },
  overrides: Record<string, string | number | undefined | null>
): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(sp)) {
    const v = Array.isArray(value) ? value[0] : value;
    if (v !== undefined && v !== "") params.set(key, v);
  }
  for (const [key, value] of Object.entries(overrides)) {
    if (value === undefined || value === null || value === "") {
      params.delete(key);
    } else {
      params.set(key, String(value));
    }
  }
  const qs = params.toString();
  return qs ? `/items?${qs}` : "/items";
}

/** トグル用：すでにその値が選択されていれば外し、なければ設定する href を返す。 */
export function toggleHref(
  sp: { [key: string]: string | string[] | undefined },
  key: string,
  value: string,
  currentlyActive: boolean
): string {
  return buildHref(sp, { [key]: currentlyActive ? undefined : value });
}
