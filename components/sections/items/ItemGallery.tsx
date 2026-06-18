import { ItemImage } from "@/components/ui/ItemImage";
import type { Item } from "@/lib/data/items";

/**
 * 実画像は存在しないため、メインの大きな ItemImage に
 * 同じグラデーション／絵文字のサムネイルを擬似ギャラリーとして並べる。
 */
export function ItemGallery({ item }: { item: Item }) {
  const thumbs = Array.from({ length: 4 });

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-border">
        <ItemImage
          gradient={item.gradient}
          emoji={item.emoji}
          sold={item.status === "sold"}
          size="lg"
          className="aspect-square w-full"
        />
      </div>

      <div className="grid grid-cols-4 gap-3">
        {thumbs.map((_, i) => (
          <div
            key={i}
            className={`overflow-hidden rounded-lg border transition-colors ${
              i === 0 ? "border-accent/50" : "border-border"
            }`}
          >
            <ItemImage
              gradient={item.gradient}
              emoji={item.emoji}
              size="sm"
              className="aspect-square w-full opacity-80"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
