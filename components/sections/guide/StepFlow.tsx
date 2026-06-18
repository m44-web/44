import { MotionWrapper } from "@/components/ui/MotionWrapper";

type Step = { step: string; title: string; body: string };

export function StepFlow({ steps }: { steps: readonly Step[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <MotionWrapper key={step.step} delay={i * 0.1}>
          <div className="h-full rounded-xl border border-border bg-card-bg p-6 transition-colors hover:border-accent/30">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/30 bg-accent/15 font-display text-base font-bold text-accent">
              {step.step}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-text-primary">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {step.body}
            </p>
          </div>
        </MotionWrapper>
      ))}
    </div>
  );
}
