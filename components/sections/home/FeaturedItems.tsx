import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { ItemCard } from "@/components/ui/ItemCard";
import { getFeaturedItems, getNewArrivals } from "@/lib/data/items";

function ItemRow({
  title,
  href,
  items,
}: {
  title: string;
  href: string;
  items: ReturnType<typeof getFeaturedItems>;
}) {
  return (
    <div>
      <div className="mb-6 flex items-end justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
          {title}
        </h2>
        <Link
          href={href}
          className="shrink-0 text-sm text-accent transition-colors hover:text-accent-dark"
        >
          すべて見る →
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export function FeaturedItems() {
  const featured = getFeaturedItems(8);
  const fresh = getNewArrivals(4);

  return (
    <section className="bg-sub-bg py-20">
      <Container className="space-y-16">
        <MotionWrapper>
          <ItemRow title="注目の商品" href="/items?sort=popular" items={featured} />
        </MotionWrapper>
        <MotionWrapper>
          <ItemRow title="新着の出品" href="/items?sort=newest" items={fresh} />
        </MotionWrapper>
      </Container>
    </section>
  );
}
