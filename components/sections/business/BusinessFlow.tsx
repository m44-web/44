import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { businessFlow } from "@/lib/data/business";

export function BusinessFlow() {
  return (
    <section className="bg-sub-bg/40 py-16 sm:py-20">
      <Container>
        <MotionWrapper>
          <SectionHeading
            title="導入の流れ"
            subtitle="お問い合わせから運用開始まで、専任担当がサポートします"
          />
        </MotionWrapper>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {businessFlow.map((item, i) => (
            <MotionWrapper key={item.step} delay={i * 0.1}>
              <div className="relative h-full rounded-xl border border-border bg-card-bg p-6 transition-colors hover:border-accent-2/40">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-accent-2/30 bg-accent-2/15 font-display text-base font-bold text-accent-2">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {item.body}
                </p>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </Container>
    </section>
  );
}
