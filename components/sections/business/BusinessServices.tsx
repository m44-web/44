import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { businessServices } from "@/lib/data/business";

export function BusinessServices() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <MotionWrapper>
          <SectionHeading
            title="法人向けサービス"
            subtitle="買取・出品・卸まで、ビジネスのリユースをまとめて支援します"
          />
        </MotionWrapper>
        <div className="grid gap-6 lg:grid-cols-3">
          {businessServices.map((service, i) => (
            <MotionWrapper key={service.id} delay={i * 0.1}>
              <div
                id={service.id}
                className="flex h-full scroll-mt-24 flex-col rounded-xl border border-border bg-card-bg p-7 transition-colors hover:border-accent-2/40"
              >
                <span className="text-4xl" aria-hidden="true">
                  {service.emoji}
                </span>
                <h3 className="mt-4 text-xl font-bold text-text-primary">
                  {service.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent-2">
                  {service.lead}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {service.body}
                </p>
                <ul className="mt-5 space-y-2 border-t border-border pt-5">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-text-primary"
                    >
                      <svg
                        className="mt-0.5 shrink-0 text-accent-2"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </Container>
    </section>
  );
}
