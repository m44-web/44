import Link from "next/link";
import type { Item } from "@/lib/data/items";
import { getCondition } from "@/lib/data/conditions";
import { formatPrice, discountRate } from "@/lib/format";
import { ItemImage } from "./ItemImage";
import { Pill } from "./Pill";

export function ItemCard({ item }: { item: Item }) {
  const discount = discountRate(item.price, item.originalPrice);
  const isBusiness = item.sellerType === "business";

  return (
    <Link
      href={`/items/${item.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card-bg transition-all duration-300 hover:border-accent/40 hover:shadow-[0_0_24px_rgba(22,224,163,0.12)]"
    >
      <div className="relative aspect-square">
        <ItemImage
          gradient={item.gradient}
          emoji={item.emoji}
          sold={item.status === "sold"}
          size="lg"
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]"
        />

        {/* top-left badges */}
        <div className="absolute left-2 top-2 flex flex-col items-start gap-1">
          {discount && (
            <span className="rounded-md bg-danger px-1.5 py-0.5 text-xs font-bold text-white">
              {discount}% OFF
            </span>
          )}
          {item.bulk && <Pill tone="gold">まとめ売り</Pill>}
        </div>

        {/* like count */}
        <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-black/50 px-2 py-0.5 text-xs text-white backdrop-blur-sm">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-danger">
            <path d="M12 21s-7.5-4.6-10-9.2C.4 8.4 2 4.8 5.5 4.8c2 0 3.4 1.2 4.5 2.6 1.1-1.4 2.5-2.6 4.5-2.6C18 4.8 19.6 8.4 18 11.8 15.5 16.4 12 21 12 21z" />
          </svg>
          {item.likes}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-3">
        <div className="flex items-center gap-1.5">
          <Pill tone={isBusiness ? "gold" : "accent"}>
            {isBusiness ? "法人" : "個人"}
          </Pill>
          <Pill tone="neutral">{getCondition(item.condition).short}</Pill>
        </div>

        <h3 className="line-clamp-2 text-sm leading-snug text-text-primary">
          {item.title}
        </h3>

        <div className="mt-auto flex items-end gap-2">
          <span className="text-lg font-bold text-text-primary">
            {formatPrice(item.price)}
          </span>
          {item.originalPrice && (
            <span className="mb-0.5 text-xs text-text-secondary line-through">
              {formatPrice(item.originalPrice)}
            </span>
          )}
        </div>
        {item.bulk && (
          <p className="text-xs text-accent-2">
            {item.bulk.minQty}
            {item.bulk.unit}〜 / 在庫{item.bulk.stock}
            {item.bulk.unit}
          </p>
        )}
      </div>
    </Link>
  );
}
