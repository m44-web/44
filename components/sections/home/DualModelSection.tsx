import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { Button } from "@/components/ui/Button";
import { dualModel } from "@/lib/data/home";

export function DualModelSection() {
  return (
    <section className="py-20">
      <Container>
        <MotionWrapper>
          <SectionHeading
            title="個人も、法人も。"
            subtitle="C2CのフリマとB2Bの取引が、ひとつのマーケットでつながる"
          />
        </MotionWrapper>

        <div className="grid gap-6 lg:grid-cols-2">
          {dualModel.map((m, i) => {
            const isGold = m.accent === "gold";
            return (
              <MotionWrapper key={m.key} delay={i * 0.1} direction={i === 0 ? "right" : "left"}>
                <div
                  className={`relative h-full overflow-hidden rounded-2xl border bg-card-bg p-8 ${
                    isGold ? "border-accent-2/30" : "border-accent/30"
                  }`}
                >
                  <div
                    className={`absolute -right-16 -top-16 h-48 w-48 rounded-full blur-[80px] ${
                      isGold ? "bg-accent-2/15" : "bg-accent/15"
                    }`}
                  />
                  <div className="relative">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                        isGold
                          ? "bg-accent-2/15 text-accent-2"
                          : "bg-accent/15 text-accent"
                      }`}
                    >
                      {m.badge}
                    </span>
                    <h3 className="mt-5 text-2xl font-bold text-text-primary">
                      {m.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-text-secondary">{m.body}</p>

                    <ul className="mt-6 space-y-3">
                      {m.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5 text-sm text-text-primary">
                          <span className={isGold ? "text-accent-2" : "text-accent"}>✓</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <Button href={m.cta.href} variant={isGold ? "gold" : "primary"}>
                        {m.cta.label}
                      </Button>
                    </div>
                  </div>
                </div>
              </MotionWrapper>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
