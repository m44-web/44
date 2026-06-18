export function formatPrice(value: number): string {
  return `¥${value.toLocaleString("ja-JP")}`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString("ja-JP");
}

/** 出品からの経過をざっくり表示 */
export function formatRelativeDays(days: number): string {
  if (days <= 0) return "今日";
  if (days === 1) return "昨日";
  if (days < 7) return `${days}日前`;
  if (days < 30) return `${Math.floor(days / 7)}週間前`;
  return `${Math.floor(days / 30)}ヶ月前`;
}

export function discountRate(price: number, original?: number): number | null {
  if (!original || original <= price) return null;
  return Math.round((1 - price / original) * 100);
}
