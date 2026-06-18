import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { howToBuy } from "@/lib/data/home";

export function HowItWorks() {
  return (
    <section className="bg-sub-bg py-20">
      <Container>
        <MotionWrapper>
          <SectionHeading
            title="買うときの流れ"
            subtitle="エスクロー決済で、受け取るまで安心の4ステップ"
          />
        </MotionWrapper>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {howToBuy.map((s, i) => (
            <MotionWrapper key={s.step} delay={i * 0.08}>
              <div className="relative h-full rounded-xl border border-border bg-card-bg p-6">
                <span className="font-display text-4xl font-bold text-accent/30">
                  {s.step}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-text-primary">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{s.body}</p>
                {i < howToBuy.length - 1 && (
                  <span className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-accent/40 lg:block">
                    →
                  </span>
                )}
              </div>
            </MotionWrapper>
          ))}
        </div>
      </Container>
    </section>
  );
}
