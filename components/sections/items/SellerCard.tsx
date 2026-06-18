import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { formatNumber } from "@/lib/format";
import type { Seller } from "@/lib/data/items";

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={i < full ? "text-accent-2" : "text-border"}
        >
          <path d="M12 2l2.9 6.2 6.8.7-5 4.6 1.4 6.7L12 17.8 5.9 20.2l1.4-6.7-5-4.6 6.8-.7z" />
        </svg>
      ))}
    </span>
  );
}

export function SellerCard({ seller }: { seller: Seller }) {
  const isBusiness = seller.type === "business";

  return (
    <Card hover={false}>
      <div className="flex items-start gap-4">
        {/* avatar */}
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-bold ${
            isBusiness ? "bg-accent-2/15 text-accent-2" : "bg-accent/15 text-accent"
          }`}
          aria-hidden
        >
          {isBusiness ? "🏢" : seller.name.charAt(0).toUpperCase()}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate font-semibold text-text-primary">{seller.name}</h3>
            <Pill tone={isBusiness ? "gold" : "accent"}>{isBusiness ? "法人" : "個人"}</Pill>
          </div>

          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-text-secondary">
            <Stars rating={seller.rating} />
            <span className="font-medium text-text-primary">{seller.rating.toFixed(1)}</span>
            <span>（{formatNumber(seller.reviews)}件の評価）</span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-secondary">
            <span>📍 {seller.location}</span>
            <span>{seller.joinedYear}年から利用</span>
          </div>
        </div>
      </div>

      {/* verification */}
      {seller.verified && (
        <div
          className={`mt-4 flex items-start gap-2.5 rounded-lg border px-3 py-2.5 ${
            isBusiness ? "border-accent-2/30 bg-accent-2/10" : "border-accent/30 bg-accent/10"
          }`}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`mt-0.5 shrink-0 ${isBusiness ? "text-accent-2" : "text-accent"}`}
            aria-hidden
          >
            <path d="M12 2l8 3v6c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V5z" />
            <polyline points="9 12 11.5 14.5 16 9.5" />
          </svg>
          <div className="text-sm">
            <p className={`font-medium ${isBusiness ? "text-accent-2" : "text-accent"}`}>
              {isBusiness ? "古物商許可確認済み" : "本人確認済み"}
            </p>
            {isBusiness && seller.license && (
              <p className="mt-0.5 text-xs text-text-secondary">{seller.license}</p>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}
