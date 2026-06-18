import { SectionHeading } from "@/components/ui/SectionHeading";
import { ItemCard } from "@/components/ui/ItemCard";
import { getRelatedItems } from "@/lib/data/items";
import type { Item } from "@/lib/data/items";

export function RelatedItems({ item }: { item: Item }) {
  const related = getRelatedItems(item);
  if (related.length === 0) return null;

  return (
    <section>
      <SectionHeading title="関連する商品" align="left" className="mb-6" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {related.map((r) => (
          <ItemCard key={r.id} item={r} />
        ))}
      </div>
    </section>
  );
}
