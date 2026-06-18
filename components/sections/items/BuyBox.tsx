import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";
import { getCondition } from "@/lib/data/conditions";
import { formatPrice, formatRelativeDays, discountRate, formatNumber } from "@/lib/format";
import type { Item } from "@/lib/data/items";

function InfoRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <span className="shrink-0 text-sm text-text-secondary">{label}</span>
      <span className="text-right text-sm text-text-primary">{children}</span>
    </div>
  );
}

export function BuyBox({ item }: { item: Item }) {
  const discount = discountRate(item.price, item.originalPrice);
  const isBusiness = item.sellerType === "business";
  const isSold = item.status === "sold";
  const cond = getCondition(item.condition);

  return (
    <div className="flex flex-col gap-5">
      {/* badges */}
      <div className="flex flex-wrap items-center gap-2">
        <Pill tone={isBusiness ? "gold" : "accent"}>{isBusiness ? "法人出品" : "個人出品"}</Pill>
        <Pill tone="neutral">{cond.label}</Pill>
        {item.brand && <Pill tone="outline">{item.brand}</Pill>}
        {item.bulk && <Pill tone="gold">まとめ売り</Pill>}
        {isSold && <Pill tone="danger">売り切れ</Pill>}
      </div>

      {/* title */}
      <h1 className="text-xl font-bold leading-snug text-text-primary sm:text-2xl">
        {item.title}
      </h1>

      {/* price */}
      <div className="flex flex-wrap items-end gap-3">
        <span className="text-3xl font-bold text-text-primary sm:text-4xl">
          {formatPrice(item.price)}
        </span>
        {item.originalPrice && (
          <span className="mb-1 text-base text-text-secondary line-through">
            {formatPrice(item.originalPrice)}
          </span>
        )}
        {discount && (
          <span className="mb-1 rounded-md bg-danger px-2 py-0.5 text-sm font-bold text-white">
            {discount}% OFF
          </span>
        )}
      </div>
      {item.bulk && (
        <p className="-mt-2 text-sm text-accent-2">
          {item.bulk.unit}あたりの参考価格（最低 {item.bulk.minQty}
          {item.bulk.unit}〜 / 在庫 {formatNumber(item.bulk.stock)}
          {item.bulk.unit}）
        </p>
      )}

      {/* meta rows */}
      <div className="divide-y divide-border rounded-xl border border-border bg-card-bg px-4">
        <InfoRow label="配送方法">{item.shipping}</InfoRow>
        <InfoRow label="送料負担">
          {item.shippingPayer === "seller" ? "送料込み（出品者負担）" : "着払い（購入者負担）"}
        </InfoRow>
        <InfoRow label="発送元">{item.location}</InfoRow>
        <InfoRow label="出品日時">{formatRelativeDays(item.createdDaysAgo)}</InfoRow>
        <InfoRow label="いいね">
          <span className="inline-flex items-center gap-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-danger" aria-hidden>
              <path d="M12 21s-7.5-4.6-10-9.2C.4 8.4 2 4.8 5.5 4.8c2 0 3.4 1.2 4.5 2.6 1.1-1.4 2.5-2.6 4.5-2.6C18 4.8 19.6 8.4 18 11.8 15.5 16.4 12 21 12 21z" />
            </svg>
            {formatNumber(item.likes)}
          </span>
        </InfoRow>
      </div>

      {/* tags */}
      {item.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <Pill key={tag} tone="neutral">
              #{tag}
            </Pill>
          ))}
        </div>
      )}

      {/* CTAs */}
      <div className="flex flex-col gap-3">
        {item.bulk ? (
          <Button href="/contact" variant="gold" size="lg" className="w-full">
            まとめ買いの相談をする
          </Button>
        ) : (
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            disabled={isSold}
          >
            {isSold ? "売り切れました" : "購入手続きへ"}
          </Button>
        )}

        <div className="flex gap-3">
          <Button
            variant="subtle"
            size="md"
            className="flex-1"
            disabled={isSold}
          >
            <span className="inline-flex items-center gap-1.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M12 21s-7.5-4.6-10-9.2C.4 8.4 2 4.8 5.5 4.8c2 0 3.4 1.2 4.5 2.6 1.1-1.4 2.5-2.6 4.5-2.6C18 4.8 19.6 8.4 18 11.8 15.5 16.4 12 21 12 21z" />
              </svg>
              いいね
            </span>
          </Button>
          <Button href="/contact" variant="outline" size="md" className="flex-1">
            出品者に質問
          </Button>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-text-secondary">
        古物商許可をもつLITが運営。代金はLITがお預かりし、受取確認後に出品者へお支払いします。
      </p>
    </div>
  );
}
