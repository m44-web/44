import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { items, getItemById } from "@/lib/data/items";
import { getCategory } from "@/lib/data/categories";
import { ItemGallery } from "@/components/sections/items/ItemGallery";
import { BuyBox } from "@/components/sections/items/BuyBox";
import { SellerCard } from "@/components/sections/items/SellerCard";
import { SafetyInfo } from "@/components/sections/items/SafetyInfo";
import { RelatedItems } from "@/components/sections/items/RelatedItems";

export function generateStaticParams() {
  return items.map((item) => ({ id: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = getItemById(id);

  if (!item) {
    return { title: "商品が見つかりません" };
  }

  const description = item.description.slice(0, 120);
  return {
    title: item.title,
    description,
    openGraph: {
      title: item.title,
      description,
    },
  };
}

export default async function ItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = getItemById(id);

  if (!item) {
    notFound();
  }

  const category = getCategory(item.category);

  return (
    <section className="py-8 sm:py-10">
      <Container>
        {/* breadcrumb */}
        <nav aria-label="パンくず" className="mb-6 text-sm text-text-secondary">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/items" className="transition-colors hover:text-text-primary">
                商品をさがす
              </Link>
            </li>
            {category && (
              <>
                <li aria-hidden>/</li>
                <li>
                  <Link
                    href={`/items?category=${category.slug}`}
                    className="transition-colors hover:text-text-primary"
                  >
                    {category.name}
                  </Link>
                </li>
              </>
            )}
          </ol>
        </nav>

        {/* main two-column */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="lg:sticky lg:top-[88px] lg:self-start">
            <ItemGallery item={item} />
          </div>
          <BuyBox item={item} />
        </div>

        {/* description + seller + safety */}
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <MotionWrapper className="lg:col-span-2">
            <h2 className="mb-4 text-lg font-bold text-text-primary">商品の説明</h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-text-secondary">
              {item.description}
            </p>
          </MotionWrapper>

          <MotionWrapper delay={0.1}>
            <h2 className="mb-4 text-lg font-bold text-text-primary">出品者</h2>
            <SellerCard seller={item.seller} />
          </MotionWrapper>
        </div>

        <MotionWrapper className="mt-12">
          <SafetyInfo />
        </MotionWrapper>

        {/* related */}
        <MotionWrapper className="mt-16">
          <RelatedItems item={item} />
        </MotionWrapper>
      </Container>
    </section>
  );
}
