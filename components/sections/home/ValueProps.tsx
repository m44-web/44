import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { valueProps } from "@/lib/data/home";

export function ValueProps() {
  return (
    <section className="py-20">
      <Container>
        <MotionWrapper>
          <SectionHeading
            title="LITが選ばれる理由"
            subtitle="安心・自由・つながり。リユースを、もっと気持ちよく。"
          />
        </MotionWrapper>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((v, i) => (
            <MotionWrapper key={v.title} delay={i * 0.08}>
              <div className="h-full rounded-xl border border-border bg-card-bg p-6 transition-all duration-300 hover:border-accent/30 hover:shadow-[0_0_20px_rgba(22,224,163,0.1)]">
                <div className="text-3xl">{v.emoji}</div>
                <h3 className="mt-4 font-semibold text-text-primary">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{v.body}</p>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </Container>
    </section>
  );
}
