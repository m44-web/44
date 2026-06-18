import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { categories } from "@/lib/data/categories";
import { formatNumber } from "@/lib/format";

export function CategorySection() {
  return (
    <section className="py-20">
      <Container>
        <MotionWrapper>
          <SectionHeading
            title="カテゴリーからさがす"
            subtitle="ファッションから法人の業務用品まで、幅広いリユース品が揃います"
          />
        </MotionWrapper>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((c, i) => (
            <MotionWrapper key={c.slug} delay={i * 0.05}>
              <Link
                href={`/items?category=${c.slug}`}
                className="group flex items-center gap-4 overflow-hidden rounded-xl border border-border bg-card-bg p-4 transition-all duration-300 hover:border-accent/40 hover:shadow-[0_0_20px_rgba(22,224,163,0.12)]"
              >
                <span
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg text-2xl transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${c.gradient[0]}, ${c.gradient[1]})`,
                  }}
                >
                  {c.emoji}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-text-primary">
                    {c.name}
                  </span>
                  <span className="text-xs text-text-secondary">
                    {formatNumber(c.count)}点
                  </span>
                </span>
              </Link>
            </MotionWrapper>
          ))}
        </div>
      </Container>
    </section>
  );
}
